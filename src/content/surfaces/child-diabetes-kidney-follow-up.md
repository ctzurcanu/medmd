---
title: "Persistent albuminuria in a child with diabetes"
license: za-ndoh
diagram:
  summary: "Confirm the urine pattern over time and assess other causes before treatment."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Diabetic kidney disease"}]
  specialties: ["Paediatrics", "Endocrinology"]
  systems: ["Endocrine system"]
  stages: ["Follow-up"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-diabetes-kidney-follow-up-1"]
    n1: ["za-paediatric-2026/child-diabetes-kidney-follow-up-2"]
    n2: ["za-paediatric-2026/child-diabetes-kidney-follow-up-3"]
    n3: ["za-paediatric-2026/child-diabetes-kidney-follow-up-4"]
    n4: ["za-paediatric-2026/child-diabetes-kidney-follow-up-5"]
    n5: ["za-paediatric-2026/child-diabetes-kidney-follow-up-6"]
    n6: ["za-paediatric-2026/child-diabetes-kidney-follow-up-7"]
    n7: ["za-paediatric-2026/child-diabetes-kidney-follow-up-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Persistent albuminuria in a child with diabetes" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Raised spot urine albumin to<br/>creatinine ratio"]
    n1["Review three specimens over<br/>three to six months"]
    n2{"All above 2.5 mg/mmol in boys<br/>or 3.5 mg/mmol in girls?"}
    n3["Exclude other kidney disease,<br/>optimise glucose control and<br/>monitor blood pressure"]
    n4["Assess suitability for ACE<br/>inhibition with the treating<br/>team"]
    n5{"Poor response despite improved<br/>glucose control and treatment?"}
    n6["Continue surveillance"]
    n7["Discuss with paediatric<br/>endocrinology or nephrology"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n6
    n3 --> n4
    n4 --> n5
    n5 -->|"Yes"| n7
    n5 -->|"No"| n6
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
