---
title: "Planning diabetes care through adolescence"
license: za-ndoh
diagram:
  summary: "Identify medical, psychological and developmental factors that affect transition to adult care."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Type 1 diabetes"}]
  specialties: ["Paediatrics", "Endocrinology"]
  systems: ["Endocrine system"]
  stages: ["Follow-up"]
  patients: ["Adolescents"]
  boxes:
    n0: ["za-paediatric-2026/child-diabetes-transition-1"]
    n1: ["za-paediatric-2026/child-diabetes-transition-2"]
    n2: ["za-paediatric-2026/child-diabetes-transition-3"]
    n3: ["za-paediatric-2026/child-diabetes-transition-4"]
    n4: ["za-paediatric-2026/child-diabetes-transition-5"]
    n5: ["za-paediatric-2026/child-diabetes-transition-6"]
    n6: ["za-paediatric-2026/child-diabetes-transition-7"]
    n7: ["za-paediatric-2026/child-diabetes-transition-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Planning diabetes care through adolescence" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Discuss the adolescent’s<br/>preferences, maturity and local<br/>admission policy"]
    n1{"Anxiety, aggression or<br/>agitation?"}
    n2["Assess glucose disturbances<br/>alongside mental health<br/>concerns"]
    n3{"Control worsening during<br/>puberty?"}
    n4["Explore insulin resistance,<br/>missed doses, family dynamics<br/>and risk-taking without blame"]
    n5{"Do coexisting conditions still<br/>need paediatric care?"}
    n6["Coordinate continued paediatric<br/>input with the transition team"]
    n7["Plan transfer around readiness<br/>and ongoing support"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
