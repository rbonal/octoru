# Proposed data change (not applied in PR because git push was refused and the 47 KB single-line
# data/learn_topics.json cannot be safely re-transcribed through the GitHub connector).
# Apply with:  python3 state/proposed/2026-12-04-learn-links.py   (data-only, not gated)
import json
p="data/learn_topics.json"; raw=open(p).read(); d=json.loads(raw)
fix={"/fl/miami/lip-filler/guide/":("/fl/miami-dade/miami/lip-filler/","Compare lip filler providers in Miami"),
     "/fl/miami/botox/guide/":("/fl/miami-dade/miami/botox/","Compare Botox providers in Miami"),
     "/fl/miami/microneedling/guide/":("/fl/miami-dade/miami/microneedling/","Compare microneedling providers in Miami")}
for t in d:
    for l in t.get("links",[]):
        if l[1] in fix: l[0],l[1]=fix[l[1]][1],fix[l[1]][0]
    if t["slug"]=="how-much-does-botox-cost-in-florida" and not any(l[1]=="/fl/miami-dade/miami/botox/" for l in t["links"]):
        t["links"].insert(0,["Compare Botox providers in Miami","/fl/miami-dade/miami/botox/"])
    if t["slug"]=="lip-filler-vs-botox" and not any(l[1]=="/fl/miami-dade/miami/lip-filler/" for l in t["links"]):
        t["links"].insert(0,["Compare lip filler providers in Miami","/fl/miami-dade/miami/lip-filler/"])
out=json.dumps(d,ensure_ascii=False,separators=(",",":"))
open(p,"w").write(out+("\n" if raw.endswith("\n") else ""))
print("learn links updated")
