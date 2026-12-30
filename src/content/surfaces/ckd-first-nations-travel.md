---
title: "Planning travel and family support for kidney care"
license: cc-by-4.0
diagram:
  summary: "Coordinate appointments and relocation with the patient’s chosen support network."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic kidney disease"}]
  specialties: ["Nephrology", "General practice"]
  systems: ["Urinary system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-first-nations-2023/ckd-first-nations-travel-1"]
    n1: ["cari-first-nations-2023/ckd-first-nations-travel-2"]
    n2: ["cari-first-nations-2023/ckd-first-nations-travel-3"]
    n3: ["cari-first-nations-2023/ckd-first-nations-travel-4"]
    n4: ["cari-first-nations-2023/ckd-first-nations-travel-5"]
    n5: ["cari-first-nations-2023/ckd-first-nations-travel-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Planning travel and family support for kidney care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Ask the patient which family or<br/>community members they want<br/>involved"]
    n1["Check transport and<br/>accommodation needs for<br/>appointments"]
    n2{"Will treatment require<br/>relocation?"}
    n3["Arrange support for chosen<br/>family members to accompany the<br/>patient"]
    n4["Address travel needs for the<br/>patient and accompanying family"]
    n5["Offer social and psychological<br/>support and involve chosen<br/>people in dialysis and<br/>transplant decisions"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 --> n5
```

Adapted from Tunnicliffe et al., Medical Journal of Australia 219 (2023), [Recommendations for culturally safe clinical kidney care for First Nations Australians: a guideline summary](https://doi.org/10.5694/mja2.52114), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected and reworded the recommendations for this flowchart.
