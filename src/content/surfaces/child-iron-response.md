---
title: "Checking response to oral iron in a child"
license: za-ndoh
diagram:
  summary: "Follow haemoglobin recovery and decide when to investigate treatment failure."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Iron deficiency anaemia"}]
  specialties: ["Paediatrics", "Haematology"]
  systems: ["Blood"]
  stages: ["Follow-up"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-iron-response-1"]
    n1: ["za-paediatric-2026/child-iron-response-2"]
    n2: ["za-paediatric-2026/child-iron-response-3"]
    n3: ["za-paediatric-2026/child-iron-response-4"]
    n4: ["za-paediatric-2026/child-iron-response-5"]
    n5: ["za-paediatric-2026/child-iron-response-6"]
    n6: ["za-paediatric-2026/child-iron-response-7"]
    n7: ["za-paediatric-2026/child-iron-response-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Checking response to oral iron in a child" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["After starting iron, counsel on<br/>safe storage away from children"]
    n1["If the diagnosis is uncertain,<br/>consider a reticulocyte count<br/>after one to two weeks"]
    n2{"Has haemoglobin risen by at<br/>least 2 g/dL by three weeks?"}
    n3["Under this guideline, continue<br/>for three to four weeks after<br/>haemoglobin normalises to<br/>restore iron stores"]
    n4["Assess adherence, ongoing blood<br/>loss and persistent infection"]
    n5{"Poor response despite adequate<br/>treatment?"}
    n6["Refer for further investigation"]
    n7["Address the cause and reassess<br/>response"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"Correctable cause"| n7
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
