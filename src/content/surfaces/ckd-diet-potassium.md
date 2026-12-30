---
title: "Reviewing dietary potassium in chronic kidney disease"
license: cc-by-nc-4.0
diagram:
  summary: "Look for reversible contributors to high potassium before restricting foods."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic kidney disease"}, {"name": "Hyperkalaemia"}]
  specialties: ["Nephrology", "Nutrition"]
  systems: ["Urinary system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-ckd-nutrition/ckd-diet-potassium-1"]
    n1: ["cari-ckd-nutrition/ckd-diet-potassium-2"]
    n2: ["cari-ckd-nutrition/ckd-diet-potassium-3"]
    n3: ["cari-ckd-nutrition/ckd-diet-potassium-4"]
    n4: ["cari-ckd-nutrition/ckd-diet-potassium-5"]
    n5: ["cari-ckd-nutrition/ckd-diet-potassium-6"]
    n6: ["cari-ckd-nutrition/ckd-diet-potassium-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reviewing dietary potassium in chronic kidney disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Stable outpatient dietary<br/>review after high potassium has<br/>been assessed and urgent needs<br/>addressed"]
    n1["Review constipation, insulin<br/>adequacy, metabolic acidosis<br/>and medicines"]
    n2{"Receiving dialysis?"}
    n3["Review dialysis adequacy with<br/>the kidney team"]
    n4{"After addressing reversible<br/>causes, does high potassium<br/>persist?"}
    n5["Individualise dietary<br/>restriction with a renal<br/>dietitian"]
    n6["Avoid unnecessary restriction<br/>of nutritious plant foods"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from Lambert et al., Nephrology, [Commentary on the 2020 update of the KDOQI clinical practice guideline for nutrition in chronic kidney disease](https://doi.org/10.1111/nep.14025), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). MedMD selected and reworded the recommendations for this flowchart.
