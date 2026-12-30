---
title: "Suspected ketoacidosis in a child"
license: za-ndoh
diagram:
  summary: "Recognise the clinical and laboratory pattern and arrange experienced paediatric care."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Diabetic ketoacidosis"}]
  specialties: ["Paediatrics", "Endocrinology"]
  systems: ["Endocrine system"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-dka-triage-1"]
    n1: ["za-paediatric-2026/child-dka-triage-2"]
    n2: ["za-paediatric-2026/child-dka-triage-3"]
    n3: ["za-paediatric-2026/child-dka-triage-4"]
    n4: ["za-paediatric-2026/child-dka-triage-5"]
    n5: ["za-paediatric-2026/child-dka-triage-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Suspected ketoacidosis in a child" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Thirst and frequent urination<br/>with dehydration or late signs<br/>such as vomiting and deep<br/>breathing"]
    n1["Assess airway, consciousness<br/>and circulation immediately.<br/>Seek specialist advice early"]
    n2["Check glucose, ketones and<br/>blood gas"]
    n3{"Ketosis and metabolic acidosis<br/>with raised glucose?"}
    n4["Arrange admission to a unit<br/>experienced in paediatric<br/>ketoacidosis"]
    n5["Normal glucose can rarely<br/>accompany ketoacidosis. Review<br/>ketosis and acidosis urgently<br/>if suspicion persists"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No or unclear"| n5
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
