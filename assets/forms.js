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
    var q = new URLSearchParams(location.search);
    Array.prototype.forEach.call(form.elements, function (el) {
      if (el.name && q.get(el.name) && !el.value) el.value = q.get(el.name);
    });
    if (q.get("name") && form.elements.clinic && !form.elements.clinic.value) form.elements.clinic.value = q.get("name");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var consent = form.elements.consent;
      if (consent && !consent.checked) return show(status, "Please tick the consent box first.", false);
      if (!form.checkValidity()) return show(status, "Please fill in the required fields.", false);
      if (!endpoint) return show(status, FALLBACK[kind] || "Nothing was sent.", false);
      var fields = {};
      Array.prototype.forEach.call(form.elements, function (el) {
        if (!el.name) return;
        fields[el.name] = el.type === "checkbox" ? el.checked : el.value;
      });
      button.disabled = true;
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form: kind,
          route: form.getAttribute("data-route") || "",
          context: form.getAttribute("data-context") || q.get("clinic") || "",
          page: location.pathname,
          submitted_at: new Date().toISOString(),
          fields: fields
        })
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
