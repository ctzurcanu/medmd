---
title: "Feeding readiness for discharge after preterm birth"
license: cc-by-4.0
diagram:
  summary: "Distinguish feeding immaturity from an ongoing medical need for tube feeding."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Preterm birth" }, { name: "Feeding difficulty" }]
  specialties: [Neonatology, Paediatrics]
  systems: [Digestive system]
  stages: [Follow-up]
  patients: [Newborns]
  boxes:
    start: [ar-preterm-follow-up-2023/r07]
    oral: [ar-preterm-follow-up-2023/r07]
    cause: [ar-preterm-follow-up-2023/r08]
    defer: [ar-preterm-follow-up-2023/r08]
    medical: [ar-preterm-follow-up-2023/r09]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Feeding readiness for discharge after preterm birth" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Stable preterm infant<br/>still needs tube feeds?"}
  start -->|no| oral["Full oral feeding supports discharge<br/>Prefer human milk"]
  start -->|yes| cause{"Why is the tube needed?"}
  cause -->|immaturity| defer["Suggest deferring discharge"]
  cause -->|another medical condition| medical["Consider discharge with an<br/>individual tube feeding plan"]
```

Point at a box to see its supporting recommendation.

This is the feeding component of Argentina’s discharge assessment. The neonatal team also considers medical stability and family readiness.
