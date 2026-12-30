---
title: "Starting complementary foods after preterm birth"
license: cc-by-4.0
diagram:
  summary: "Consider corrected age, growth, motor readiness and swallowing safety when planning the first foods."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Preterm birth" }, { name: "Infant nutrition" }]
  specialties: [Paediatrics, Nutrition]
  systems: [Digestive system]
  stages: [Prevention, Follow-up]
  patients: [Infants]
  boxes:
    start: [ar-preterm-follow-up-2023/r57]
    growth: [ar-preterm-follow-up-2023/r58]
    milk: [ar-preterm-follow-up-2023/r58]
    age: [ar-preterm-follow-up-2023/r59]
    ready: [ar-preterm-follow-up-2023/r59]
    feed: [ar-preterm-follow-up-2023/r59]
    adapt: [ar-preterm-follow-up-2023/r60]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Starting complementary foods after preterm birth" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Preterm infant receiving milk<br/>Prefer human milk alone initially"] --> growth["Review weight and length"]
  growth --> age{"At least 6 months<br/>corrected age?"}
  age -->|no| milk["Continue milk feeding<br/>and review growth"]
  age -->|yes| ready{"Motor development supports<br/>safe supervised swallowing?"}
  ready -->|yes| feed["Consider introducing<br/>complementary foods"]
  ready -->|no| adapt["Individualise timing<br/>to developmental readiness"]
```

Point at a box to see its supporting recommendation.

Argentina specifies corrected age for infants born preterm. Readiness includes safe swallowing under supervision.
