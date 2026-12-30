---
title: "Assessing suitability for home peritoneal dialysis"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Identify anatomic barriers and practical support needs before agreeing on home treatment."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic kidney disease"}]
  specialties: ["Nephrology"]
  systems: ["Urinary system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-5808/home-dialysis-suitability-1"]
    n1: ["ietsi-5808/home-dialysis-suitability-2"]
    n2: ["ietsi-5808/home-dialysis-suitability-3"]
    n3: ["ietsi-5808/home-dialysis-suitability-4"]
    n4: ["ietsi-5808/home-dialysis-suitability-5"]
    n5: ["ietsi-5808/home-dialysis-suitability-6"]
    n6: ["ietsi-5808/home-dialysis-suitability-7"]
    n7: ["ietsi-5808/home-dialysis-suitability-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Assessing suitability for home peritoneal dialysis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Adult considering kidney<br/>replacement therapy"]
    n1["Review transplant feasibility<br/>and discuss treatment goals<br/>with the patient and family"]
    n2{"If considering peritoneal<br/>dialysis, is there an absolute<br/>abdominal contraindication or a<br/>nonfunctional peritoneum?"}
    n3["Discuss other suitable<br/>modalities with the renal team"]
    n4["Review previous abdominal<br/>surgery, stomas, respiratory<br/>disease and other relative<br/>contraindications"]
    n5{"Can the technique be performed<br/>safely given function, support<br/>and home conditions?"}
    n6["Discuss peritoneal dialysis in<br/>light of patient preferences<br/>and clinical suitability"]
    n7["Review barriers, available<br/>assistance and alternative<br/>dialysis settings"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Adapted from [EsSalud, IETSI, Peru (2025)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5808) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
