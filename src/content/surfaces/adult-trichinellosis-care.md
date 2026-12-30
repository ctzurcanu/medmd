---
title: "Care for acute trichinellosis and later symptoms"
license: cc-by-4.0
diagram:
  summary: "Decide on hospital care according to acute severity and distinguish chronic sequelae requiring supportive treatment."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Trichinellosis" }]
  specialties: [Infectious diseases]
  systems: [Whole body]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [ar-trichinellosis-2021/mild, ar-trichinellosis-2021/admit, ar-trichinellosis-2021/late]
    acute: [ar-trichinellosis-2021/mild, ar-trichinellosis-2021/admit]
    mild: [ar-trichinellosis-2021/mild]
    severe: [ar-trichinellosis-2021/admit]
    moderate: [ar-trichinellosis-2021/admit]
    combine: [ar-trichinellosis-2021/admit]
    follow: [ar-trichinellosis-2021/notify]
    chronic: [ar-trichinellosis-2021/late]
    services: [ar-trichinellosis-2021/late]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Care for acute trichinellosis and later symptoms" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Nonpregnant adult with trichinellosis<br/>Which clinical phase?"}
  start -->|acute| acute{"Assessed severity?"}
  acute -->|severe| severe["Admit to hospital"]
  acute -->|moderate| moderate["Assess need for admission"]
  severe --> combine["Anthelmintic plus glucocorticoid<br/>Correct fluid and electrolyte deficits"]
  moderate --> combine
  acute -->|mild| mild["Anthelmintic and<br/>symptom management"]
  combine --> follow["Notify and arrange follow-up"]
  mild --> follow
  start -->|established sequelae| chronic["No further anthelmintic<br/>for chronic sequelae"]
  chronic --> services["Physiotherapy and<br/>psychological support"]
```

Point at a box to see its supporting recommendation.

This is Argentina’s approach to clinical care in adults. Pregnancy and children require separate assessment. Use specialist guidance to establish disease phase and select medicines.
