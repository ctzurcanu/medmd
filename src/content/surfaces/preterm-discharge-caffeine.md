---
title: "Discharge after caffeine treatment for apnoea"
license: cc-by-4.0
diagram:
  summary: "Identify the observation period after caffeine is stopped in an otherwise stable preterm baby."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Apnoea of prematurity" }, { name: "Preterm birth" }]
  specialties: [Neonatology, Paediatrics]
  systems: [Respiratory system]
  stages: [Follow-up]
  patients: [Newborns]
  boxes:
    start: [ar-preterm-follow-up-2023/r05]
    taking: [ar-preterm-follow-up-2023/r05]
    wait: [ar-preterm-follow-up-2023/r05]
    apnoea: [ar-preterm-follow-up-2023/r06]
    continue: [ar-preterm-follow-up-2023/r06]
    consider: [ar-preterm-follow-up-2023/r06]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Discharge after caffeine treatment for apnoea" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Otherwise stable preterm infant<br/>treated with caffeine for apnoea"] --> taking{"Still receiving caffeine?"}
  taking -->|yes| wait["Defer discharge while<br/>caffeine continues"]
  taking -->|stopped| apnoea{"Seven monitored days<br/>free of apnoea since stopping?"}
  apnoea -->|no| continue["Continue neonatal<br/>intensive care monitoring"]
  apnoea -->|yes| consider["Review the remaining<br/>discharge criteria"]
```

Point at a box to see its supporting recommendation.

Argentina’s guidance concerns discharge timing. See [apnoea of prematurity](../apnoea-of-prematurity/) for the treatment indication.
