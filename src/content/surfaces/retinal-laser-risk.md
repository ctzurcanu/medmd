---
title: "Laser treatment in severe diabetic retinopathy"
license: cc-by-4.0
diagram:
  summary: "Identify features that favour panretinal laser before proliferative disease develops. This pathway reflects the Peruvian edition."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Diabetic retinopathy"}]
  specialties: ["Ophthalmology", "Endocrinology"]
  systems: ["Sense organs"]
  stages: ["Treatment"]
  patients: ["Adults with diabetes"]
  boxes:
    n0: ["ietsi-1816/retinal-laser-risk-1"]
    n1: ["ietsi-1816/retinal-laser-risk-2"]
    n2: ["ietsi-1816/retinal-laser-risk-3"]
    n3: ["ietsi-1816/retinal-laser-risk-4"]
    n4: ["ietsi-1816/retinal-laser-risk-5"]
    n5: ["ietsi-1816/retinal-laser-risk-6"]
    n6: ["ietsi-1816/retinal-laser-risk-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Laser treatment in severe diabetic retinopathy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Ophthalmologist confirms severe<br/>non-proliferative or<br/>proliferative retinopathy"]
    n1{"Is there proliferation?"}
    n2["Offer panretinal laser under<br/>the cited protocol"]
    n3["Review follow-up barriers, poor<br/>metabolic control, kidney<br/>disease, pregnancy and<br/>proliferation in the other eye"]
    n4{"Additional risk present?"}
    n5["Consider panretinal laser with<br/>the retinal specialist"]
    n6["Individualise eye surveillance<br/>and risk factor management"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from [EsSalud, IETSI, Peru (2019)](https://repositorio.essalud.gob.pe/handle/20.500.12959/1816) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
