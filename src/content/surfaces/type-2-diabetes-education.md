---
title: "Scheduling self-management education for type 2 diabetes"
license: cc-by-4.0
diagram:
  summary: "Plan an initial programme, decide when to involve a caregiver and identify the triggers for refresher sessions."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Diabetes mellitus, type 2" }]
  specialties: [Endocrinology, General practice]
  systems: [Endocrine system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [ar-type-2-diabetes-2019/p18course]
    course: [ar-type-2-diabetes-2019/p18course]
    caregiver: [ar-type-2-diabetes-2019/p18support]
    involve: [ar-type-2-diabetes-2019/p18support]
    later: [ar-type-2-diabetes-2019/p18refresh]
    refresh: [ar-type-2-diabetes-2019/p18refresh]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Scheduling self-management education for type 2 diabetes" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Adult diagnosed with type 2 diabetes"] --> course["Arrange 10–12 hours of education<br/>preferably in the first year"]
  course --> caregiver{"Does the person need<br/>caregiver support?"}
  caregiver -->|yes| involve["Consider including caregivers"]
  caregiver -->|no| later{"One year after the programme,<br/>targets missed, treatment intensified<br/>or another clinical need?"}
  involve --> later
  later -->|yes| refresh["Consider 2–4 hours of<br/>refresher education"]
```

Point at a box to see its supporting recommendation.

Argentina’s panel allows individual sessions, groups or a combination with a trained care team. A clinical trigger may prompt reinforcement sooner.
