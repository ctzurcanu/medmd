---
title: "Suspected marrow failure in a child"
license: za-ndoh
diagram:
  summary: "Recognise pancytopenia and arrange specialist assessment and safe transfer."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Aplastic anaemia"}]
  specialties: ["Paediatrics", "Haematology"]
  systems: ["Blood"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-aplastic-anaemia-1"]
    n1: ["za-paediatric-2026/child-aplastic-anaemia-2"]
    n2: ["za-paediatric-2026/child-aplastic-anaemia-3"]
    n3: ["za-paediatric-2026/child-aplastic-anaemia-4"]
    n4: ["za-paediatric-2026/child-aplastic-anaemia-5"]
    n5: ["za-paediatric-2026/child-aplastic-anaemia-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Suspected marrow failure in a child" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Pallor with unexplained<br/>bleeding, purpura or repeated<br/>severe infections"]
    n1["Review haemoglobin, white cells<br/>and platelets"]
    n2{"Are all three cell lines<br/>reduced?"}
    n3["Consider marrow failure. Look<br/>for abnormal thumbs, short<br/>stature and pigment changes<br/>suggesting inherited disease"]
    n4["Refer every suspected case.<br/>Discuss stabilisation and any<br/>transfusion needs with<br/>paediatrics before transport"]
    n5["Evaluate other causes of<br/>bleeding, infection or anaemia"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n5
    n3 --> n4
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
