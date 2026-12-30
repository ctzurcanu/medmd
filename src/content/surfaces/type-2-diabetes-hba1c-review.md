---
title: "Timing an HbA1c review in type 2 diabetes"
license: cc-by-4.0
diagram:
  summary: "Use target attainment and treatment stability to plan retesting and recognise when HbA1c is unreliable."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Diabetes mellitus, type 2" }]
  specialties: [Endocrinology, General practice]
  systems: [Endocrine system]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    start: [ar-type-2-diabetes-2019/p21unreliable]
    substitute: [ar-type-2-diabetes-2019/p21unreliable]
    target: [ar-type-2-diabetes-2019/p21working]
    working: [ar-type-2-diabetes-2019/p21working]
    stable: [ar-type-2-diabetes-2019/p21stable]
    six: [ar-type-2-diabetes-2019/p21stable]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Timing an HbA1c review in type 2 diabetes" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Can HbA1c reliably track control<br/>in this adult with type 2 diabetes?"}
  start -->|no| substitute["Use an alternative such as<br/>blood glucose self-monitoring"]
  start -->|yes| target{"Individual goal reached?"}
  target -->|no| working["Repeat HbA1c in 3–6 months"]
  target -->|yes| stable{"Treatment unchanged?"}
  stable -->|yes| six["Repeat HbA1c every 6 months"]
```

Point at a box to see its supporting recommendation.

Argentina’s six-month maintenance interval assumes stable treatment. This chart covers routine follow-up after a target has been agreed.
