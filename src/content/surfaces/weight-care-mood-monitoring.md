---
title: "Monitoring mood and weight together"
license: cc-by-4.0
diagram:
  summary: "Identify which additional checks belong in follow-up for depression, overweight or obesity."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Obesity" }, { name: "Overweight" }, { name: "Depression" }]
  specialties: [General practice, Psychiatry]
  systems: [Nervous system, Endocrine system]
  stages: [Screening, Follow-up]
  patients: [Adults]
  boxes:
    start: [nz-adult-weight-2017/p26reciprocal]
    mood: [nz-adult-weight-2017/p26reciprocal]
    weight: [nz-adult-weight-2017/p26reciprocal]
    review: [nz-adult-weight-2017/p08mental]
    plan: [nz-adult-weight-2017/p26integrate]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Monitoring mood and weight together" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Adult follow-up<br/>Which conditions apply?"}
  start -->|depression| weight["Monitor weight over time"]
  start -->|overweight or obesity| mood["Monitor mood over time"]
  mood --> review["Explore distress, body image<br/>and disordered eating"]
  review --> plan["Address mental and physical<br/>health together in the care plan"]
  weight --> plan
```

Point at a box to see its supporting recommendation.

Apply both branches when the conditions coexist. New Zealand’s 2017 panel includes mental wellbeing in routine weight follow-up.
