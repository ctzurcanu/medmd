---
title: "Investigating low calcium in a child"
license: za-ndoh
diagram:
  summary: "Recognise acute neuromuscular and cardiac findings and investigate the underlying deficiency."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hypocalcaemia"}]
  specialties: ["Paediatrics", "Endocrinology"]
  systems: ["Endocrine system"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-hypocalcaemia-1"]
    n1: ["za-paediatric-2026/child-hypocalcaemia-2"]
    n2: ["za-paediatric-2026/child-hypocalcaemia-3"]
    n3: ["za-paediatric-2026/child-hypocalcaemia-4"]
    n4: ["za-paediatric-2026/child-hypocalcaemia-5"]
    n5: ["za-paediatric-2026/child-hypocalcaemia-6"]
    n6: ["za-paediatric-2026/child-hypocalcaemia-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Investigating low calcium in a child" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Check for spasms, stridor from<br/>laryngospasm, weakness and<br/>prolonged QT"]
    n1{"Acute symptomatic<br/>hypocalcaemia?"}
    n2["Arrange urgent IV calcium<br/>gluconate treatment with ECG<br/>monitoring"]
    n3["Check calcium, albumin,<br/>magnesium, phosphate, alkaline<br/>phosphatase and<br/>25-hydroxyvitamin D"]
    n4{"Magnesium low?"}
    n5["Correct magnesium deficiency"]
    n6["Address abnormal phosphate and<br/>the underlying cause before<br/>planning long-term calcium<br/>therapy"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
    n5 --> n6
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
