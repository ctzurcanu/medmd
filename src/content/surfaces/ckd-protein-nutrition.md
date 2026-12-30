---
title: "Reviewing protein intake before dialysis"
license: cc-by-nc-4.0
diagram:
  summary: "Assess wasting risk and food choices in adults without diabetes who have stage 3 to 5 kidney disease."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic kidney disease"}]
  specialties: ["Nephrology", "Nutrition"]
  systems: ["Urinary system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-ckd-nutrition/ckd-protein-nutrition-1"]
    n1: ["cari-ckd-nutrition/ckd-protein-nutrition-2"]
    n2: ["cari-ckd-nutrition/ckd-protein-nutrition-3"]
    n3: ["cari-ckd-nutrition/ckd-protein-nutrition-4"]
    n4: ["cari-ckd-nutrition/ckd-protein-nutrition-5"]
    n5: ["cari-ckd-nutrition/ckd-protein-nutrition-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reviewing protein intake before dialysis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Adult without diabetes, stage 3<br/>to 5 kidney disease and no<br/>dialysis"]
    n1["Screen for nutritional risk and<br/>review energy intake and<br/>quality of life"]
    n2{"Concern for protein-energy<br/>wasting?"}
    n3["Prioritise dietetic assessment<br/>and adequate intake"]
    n4["Choose an individual protein<br/>target and discuss the burdens<br/>of intensive restriction"]
    n5["Consider plant proteins and<br/>less processed food and added<br/>salt within the individual plan"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 --> n5
```

Adapted from Lambert et al., Nephrology, [Commentary on the 2020 update of the KDOQI clinical practice guideline for nutrition in chronic kidney disease](https://doi.org/10.1111/nep.14025), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). MedMD selected and reworded the recommendations for this flowchart.
