---
title: "Recognising a first presentation of childhood diabetes"
license: za-ndoh
diagram:
  summary: "Use symptoms and laboratory glucose results to identify diabetes and assess for emergency complications."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Type 1 diabetes"}]
  specialties: ["Paediatrics", "Endocrinology"]
  systems: ["Endocrine system"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-diabetes-presentation-1"]
    n1: ["za-paediatric-2026/child-diabetes-presentation-2"]
    n2: ["za-paediatric-2026/child-diabetes-presentation-3"]
    n3: ["za-paediatric-2026/child-diabetes-presentation-4"]
    n4: ["za-paediatric-2026/child-diabetes-presentation-5"]
    n5: ["za-paediatric-2026/child-diabetes-presentation-6"]
    n6: ["za-paediatric-2026/child-diabetes-presentation-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Recognising a first presentation of childhood diabetes" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Thirst, frequent urination,<br/>weight loss or failure to gain<br/>weight"]
    n1{"Dehydration, deep breathing,<br/>vomiting, abdominal pain or<br/>reduced alertness?"}
    n2["Assess urgently for<br/>ketoacidosis with glucose,<br/>ketones and blood gas"]
    n3{"Classic symptoms and random<br/>serum glucose at least 11.1<br/>mmol/L?"}
    n4["Arrange prompt care through a<br/>paediatric diabetes unit and<br/>assess insulin needs"]
    n5{"Fasting plasma glucose at least<br/>7 mmol/L after at least eight<br/>hours without calories?"}
    n6["Review persistent suspicion<br/>clinically. A glucose tolerance<br/>test is seldom needed for<br/>typical type 1 disease"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n5 -->|"Yes"| n4
    n5 -->|"No or unknown"| n6
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
