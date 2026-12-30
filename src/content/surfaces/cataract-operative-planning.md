---
title: "Planning cataract surgery in adults"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Select preoperative tests and discuss anaesthesia and lens timing for the individual eye."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Cataract"}]
  specialties: ["Ophthalmology", "Anaesthesia"]
  systems: ["Sense organs"]
  stages: ["Treatment"]
  patients: ["Adults", "Older adults"]
  boxes:
    n0: ["ietsi-5015/cataract-operative-planning-1"]
    n1: ["ietsi-5015/cataract-operative-planning-2"]
    n2: ["ietsi-5015/cataract-operative-planning-3"]
    n3: ["ietsi-5015/cataract-operative-planning-4"]
    n4: ["ietsi-5015/cataract-operative-planning-5"]
    n5: ["ietsi-5015/cataract-operative-planning-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Planning cataract surgery in adults" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Adult with an indication for<br/>cataract surgery"]
    n1{"Do comorbidities create a<br/>specific need for testing?"}
    n2["Order tests targeted to those<br/>needs"]
    n3["Assess suitability for topical<br/>anaesthesia and individualise<br/>alternatives with the surgeon"]
    n4["Select the operative technique<br/>according to the eye, equipment<br/>and surgical expertise"]
    n5["Decide whether to implant the<br/>monofocal lens during the<br/>operation or at a later<br/>procedure"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 --> n4
    n4 --> n5
```

Adapted from [EsSalud, IETSI, Peru (2023)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5015) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
