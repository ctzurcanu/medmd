---
title: 'Delirium in palliative care'
license: za-ndoh
diagram:
  summary: 'Causes and calm first, medicines only when needed.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Delirium' }]
  specialties: [Palliative care, Psychiatry]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-pall/e1]
    agi: [za-pall/e1, za-pall/e2]
    calm: [za-pall/e1]
    ola: [za-pall/e2]
    bet: [za-pall/e3]
    go: [za-pall/e1]
    lor: [za-pall/e3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Delirium in palliative care' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["New confusion: look for<br/>and treat the cause"] --> agi{"Agitated or<br/>distressed?"}
  agi -->|no| calm["Calm place, family,<br/>fewer medicines"]
  agi -->|yes| ola["Olanzapine, small dose,<br/>can be repeated"]
  ola --> bet{"Calmer?"}
  bet -->|yes| go["Go on, stop<br/>when possible"]
  bet -->|no| lor["Lorazepam or<br/>midazolam"]
```

Point at a box to see the recommendation behind it.

Pain, a full bladder, constipation, infection and medicines are common causes (general knowledge).
