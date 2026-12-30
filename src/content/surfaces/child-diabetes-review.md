---
title: "Scheduling follow-up after childhood type 1 diabetes diagnosis"
license: za-ndoh
diagram:
  summary: "Plan clinic visits and screening for thyroid, coeliac and vascular complications."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Type 1 diabetes"}]
  specialties: ["Paediatrics", "Endocrinology"]
  systems: ["Endocrine system"]
  stages: ["Screening", "Follow-up"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-diabetes-review-1"]
    n1: ["za-paediatric-2026/child-diabetes-review-2"]
    n2: ["za-paediatric-2026/child-diabetes-review-3"]
    n3: ["za-paediatric-2026/child-diabetes-review-4"]
    n4: ["za-paediatric-2026/child-diabetes-review-5"]
    n5: ["za-paediatric-2026/child-diabetes-review-6"]
    n6: ["za-paediatric-2026/child-diabetes-review-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Scheduling follow-up after childhood type 1 diabetes diagnosis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Arrange diabetes education,<br/>dietitian input and a medical<br/>alert bracelet"]
    n1["Review at least every three<br/>months and assess thyroid<br/>function annually"]
    n2["Screen for coeliac disease at<br/>diagnosis and again three years<br/>later"]
    n3{"When should annual complication<br/>screening begin under this<br/>guideline?"}
    n4["Start five years after<br/>diagnosis"]
    n5["Start two years after diagnosis"]
    n6["Check lipids, urine albumin,<br/>retinopathy and peripheral<br/>neuropathy"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Before puberty"| n4
    n3 -->|"During puberty"| n5
    n4 --> n6
    n5 --> n6
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
