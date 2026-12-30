---
title: "Bariatric procedure choice with diabetes and reflux"
license: cc-by-4.0
diagram:
  summary: "Consider reflux and hiatus hernia once the multidisciplinary team has established surgical eligibility."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Obesity"}, {"name": "Type 2 diabetes"}]
  specialties: ["Endocrinology", "Surgery"]
  systems: ["Digestive system", "Endocrine system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-1834/diabetes-bariatric-procedure-1"]
    n1: ["ietsi-1834/diabetes-bariatric-procedure-2"]
    n2: ["ietsi-1834/diabetes-bariatric-procedure-3"]
    n3: ["ietsi-1834/diabetes-bariatric-procedure-4"]
    n4: ["ietsi-1834/diabetes-bariatric-procedure-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Bariatric procedure choice with diabetes and reflux" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Adult with diabetes being<br/>assessed for metabolic surgery"]
    n1["Review coexisting disease and<br/>the patient’s preferences"]
    n2{"Gastro-oesophageal reflux or<br/>hiatus hernia?"}
    n3["Consider gastric bypass first<br/>because sleeve gastrectomy can<br/>aggravate these conditions"]
    n4["Discuss suitability of sleeve<br/>gastrectomy and gastric bypass<br/>in the individual clinical<br/>setting"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Adapted from [EsSalud, IETSI, Peru (2020)](https://repositorio.essalud.gob.pe/handle/20.500.12959/1834) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
