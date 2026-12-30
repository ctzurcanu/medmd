---
title: "When to start and continue iron after preterm birth"
license: cc-by-4.0
diagram:
  summary: "Separate the chronological age for starting prophylactic iron from the corrected age used to plan its duration."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Preterm birth" }, { name: "Low birth weight" }, { name: "Iron deficiency" }]
  specialties: [Neonatology, Nutrition]
  systems: [Blood]
  stages: [Prevention]
  patients: [Newborns, Infants]
  boxes:
    start: [ar-preterm-follow-up-2023/r62, ar-preterm-follow-up-2023/r63]
    standard: [ar-preterm-follow-up-2023/r62]
    follow: [ar-preterm-follow-up-2023/r62, ar-preterm-follow-up-2023/r63]
    early: [ar-preterm-follow-up-2023/r63]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When to start and continue iron after preterm birth" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Preterm infant scheduled for<br/>prophylactic iron<br/>What was the birth weight?"}
  start -->|below 1,500 g| early["Start at 2 weeks<br/>chronological age"]
  start -->|1,500–2,500 g| standard["Start at 2–6 weeks<br/>chronological age"]
  early --> follow["Continue after discharge to<br/>12 months corrected age"]
  standard --> follow
```

Point at a box to see its supporting recommendation.

This covers timing in Argentina for infants born at 2,500 g or less. See [micronutrients for babies fed human milk](../preterm-micronutrients/) to review other iron sources.
