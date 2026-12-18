/* Octoru forms — one honest submit path for every form on the site.
 *
 * Before this file the patient-inquiry, claim and advertise forms all showed a
 * "thanks, queued" message without sending anything anywhere.
 *
 * Now: a form POSTs JSON to window.OCTORU_LEAD_ENDPOINT (set by the operator at deploy
 * time). Success is shown ONLY on a 2xx response. With no endpoint configured, or on
 * failure, the visitor is told plainly that nothing was sent and how to reach someone.
 * Nothing is stored in the browser and no third party receives the data.
 */
(function () {
  var endpoint = (window.OCTORU_LEAD_ENDPOINT || "").trim();
  var FALLBACK = {
    "patient-inquiry": "Online inquiries are not switched on yet, so nothing was sent. Please use the Call or Book buttons on this page to reach the provider directly.",
    "listing-claim": "Online claims are not switched on yet, so nothing was sent. Email privacy@bonalta.com with your clinic name and we will verify you by reply.",
    "advertise-interest": "Online requests are not switched on yet, so nothing was sent. Email privacy@bonalta.com with your clinic name and city."
  };
  function show(el, msg, ok) {
    if (!el) return;
    el.style.display = "block";
    el.style.color = ok ? "" : "#B42318";
    el.textContent = msg;
  }
  Array.prototype.forEach.call(document.querySelectorAll("form.octoru-form"), function (form) {
    var kind = form.getAttribute("data-form") || "form";
    var status = form.querySelector(".form-status");
    var button = form.querySelector(".submit");
    // Prefill values come from the URL fragment (/claim#clinic=slug&name=Clinic). Site links
    // use the fragment so search engines do not crawl one URL per clinic; the query string
    // (/claim?clinic=slug) is still read because links already sent by email use it.
    var q = new URLSearchParams(location.search);
    new URLSearchParams(location.hash.replace(/^#/, "")).forEach(function (v, k) {
      if (!q.get(k)) q.set(k, v);
    });
    // The visible clinic field shows the clinic's name; its slug travels as `context`.
    if (q.get("name") && form.elements.clinic && !form.elements.clinic.value) form.elements.clinic.value = q.get("name");
    Array.prototype.forEach.call(form.elements, function (el) {
      if (el.name && q.get(el.name) && !el.value) el.value = q.get(el.name);
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var consent = form.elements.consent;
      if (consent && !consent.checked) return show(status, "Please tick the consent box first.", false);
      if (!form.checkValidity()) return show(status, "Please fill in the required fields.", false);
      if (!endpoint) return show(status, FALLBACK[kind] || "Nothing was sent.", false);
      // Flat payload so form-to-email services (Formspree and similar) show every field.
      var payload = {
        form: kind,
        route: form.getAttribute("data-route") || "",
        context: form.getAttribute("data-context") || q.get("clinic") || "",
        page: location.pathname,
        _subject: "Octoru " + kind + (form.elements.clinic && form.elements.clinic.value ? ": " + form.elements.clinic.value : "")
      };
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name) return;
        payload[el.name] = el.type === "checkbox" ? (el.checked ? "yes" : "no") : el.value;
      });
      button.disabled = true;
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(payload)
      }).then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        show(status, "Sent. You will hear back within one business day.", true);
        if (window.gtag) gtag("event", "generate_lead", { form: kind });
        form.reset();
      }).catch(function () {
        button.disabled = false;
        show(status, "That did not go through, so nothing was sent. " + (FALLBACK[kind] || "").replace(/^[^.]*\. /, ""), false);
      });
    });
  });
})();
