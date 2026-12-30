---
title: "Cardiac monitoring during stimulant treatment for cancer fatigue"
license: nci-text
diagram:
  summary: "Check cardiovascular risks and plan monitoring for patients already receiving a psychostimulant."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Cancer-related fatigue" }]
  specialties: [Oncology, Cardiology]
  systems: [Cardiovascular system]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    start: [nci-fatigue-hp/risk]
    review: [nci-fatigue-hp/risk]
    monitor: [nci-fatigue-hp/monitor]
    complex: [nci-fatigue-hp/specialist]
    specialist: [nci-fatigue-hp/specialist]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Cardiac monitoring during stimulant treatment for cancer fatigue" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, select: ['TA98HEART:male:whole'], view: front }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Psychostimulant already prescribed<br/>for cancer-related fatigue"] --> review["Review cardiac history and<br/>cardiotoxic treatment exposure"]
  review --> monitor["Monitor blood pressure and<br/>heart rate throughout treatment"]
  monitor --> complex{"Complex cardiovascular<br/>concerns?"}
  complex -->|yes| specialist["Consider cardiology advice"]
  complex -->|no| monitor
```

Point at a box to see its supporting recommendation.

This chart concerns safety monitoring for an existing prescription. Evidence of benefit for cancer-related fatigue is mixed.
