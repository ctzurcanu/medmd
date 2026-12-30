---
title: "Pregnancy planning in glomerular disease"
license: cc-by-nc-4.0
diagram:
  summary: "Review fertility, treatment compatibility and effects on maternal and fetal health before conception."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Glomerular disease"}]
  specialties: ["Nephrology", "Obstetrics"]
  systems: ["Urinary system", "Reproductive system"]
  stages: ["Prevention", "Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-glomerular/glomerular-pregnancy-plan-1"]
    n1: ["cari-glomerular/glomerular-pregnancy-plan-2"]
    n2: ["cari-glomerular/glomerular-pregnancy-plan-3"]
    n3: ["cari-glomerular/glomerular-pregnancy-plan-4"]
    n4: ["cari-glomerular/glomerular-pregnancy-plan-5"]
    n5: ["cari-glomerular/glomerular-pregnancy-plan-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Pregnancy planning in glomerular disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review how pregnancy may affect<br/>kidney disease and how kidney<br/>disease may affect the<br/>pregnancy"]
    n1{"Taking potentially teratogenic<br/>treatment?"}
    n2["Use effective contraception<br/>while the team plans safe<br/>alternatives, including review<br/>of renin–angiotensin blockers"]
    n3{"Cyclophosphamide planned or<br/>previously used?"}
    n4["Discuss cumulative exposure and<br/>possible irreversible loss of<br/>fertility"]
    n5["Plan care with nephrology,<br/>obstetrics and maternal–fetal<br/>medicine"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n5
```

Adapted from Bose et al., Nephrology, [CARI Guidelines Commentary on the KDIGO Clinical Practice Guideline for the Management of Glomerular Diseases](https://doi.org/10.1111/nep.70119), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). MedMD selected and reworded the recommendations for this flowchart.
