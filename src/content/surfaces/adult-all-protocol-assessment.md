---
title: "Initial treatment assessment for acute lymphoblastic leukaemia after age 35"
license: cc-by-4.0
diagram:
  summary: "Use age, frailty and Philadelphia chromosome status to route the specialist protocol review in the Peruvian edition."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Acute lymphoblastic leukaemia"}]
  specialties: ["Oncology", "Haematology"]
  systems: ["Blood"]
  stages: ["Treatment"]
  patients: ["Adults", "Older adults"]
  boxes:
    n0: ["ietsi-1820/adult-all-protocol-assessment-1"]
    n1: ["ietsi-1820/adult-all-protocol-assessment-2"]
    n2: ["ietsi-1820/adult-all-protocol-assessment-3"]
    n3: ["ietsi-1820/adult-all-protocol-assessment-4"]
    n4: ["ietsi-1820/adult-all-protocol-assessment-5"]
    n5: ["ietsi-1820/adult-all-protocol-assessment-6"]
    n6: ["ietsi-1820/adult-all-protocol-assessment-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Initial treatment assessment for acute lymphoblastic leukaemia after age 35" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Newly diagnosed adult aged 36<br/>or older"]
    n1{"Is the patient over 60?"}
    n2{"Does the older adult meet<br/>frailty criteria?"}
    n3{"Philadelphia chromosome or<br/>BCR-ABL positive?"}
    n4["Assess for a frailty-adapted<br/>protocol and review molecular<br/>results with haematology"]
    n5["Consider a dedicated<br/>Philadelphia-positive protocol"]
    n6["Review eligibility for the<br/>age-specific<br/>Philadelphia-negative adult or<br/>older adult protocol"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 -->|"Yes"| n4
    n2 -->|"No"| n3
    n3 -->|"Yes"| n5
    n3 -->|"No"| n6
```

Adapted from [EsSalud, IETSI, Peru (2019)](https://repositorio.essalud.gob.pe/handle/20.500.12959/1820) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
