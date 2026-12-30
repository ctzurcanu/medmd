---
title: "Investigating excessive thirst and urine output in children"
license: za-ndoh
diagram:
  summary: "Interpret paired serum and urine osmolality and identify the need for specialist testing."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Diabetes insipidus"}]
  specialties: ["Paediatrics", "Endocrinology"]
  systems: ["Endocrine system"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-diabetes-insipidus-1"]
    n1: ["za-paediatric-2026/child-diabetes-insipidus-2"]
    n2: ["za-paediatric-2026/child-diabetes-insipidus-3"]
    n3: ["za-paediatric-2026/child-diabetes-insipidus-4"]
    n4: ["za-paediatric-2026/child-diabetes-insipidus-5"]
    n5: ["za-paediatric-2026/child-diabetes-insipidus-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Investigating excessive thirst and urine output in children" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Excess thirst and urination,<br/>sometimes poor growth in<br/>infants"]
    n1["Document urine volume and<br/>obtain paired serum and urine<br/>osmolality"]
    n2{"Serum above 300 and urine below<br/>300 mOsm per kg?"}
    n3["Pattern suggests diabetes<br/>insipidus"]
    n4["Review other causes of polyuria<br/>and any remaining diagnostic<br/>uncertainty"]
    n5["Refer suspected cases for<br/>specialist assessment. Water<br/>deprivation testing requires<br/>specialist supervision"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n5
    n4 --> n5
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
