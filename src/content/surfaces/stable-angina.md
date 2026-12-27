---
title: 'Stable angina'
license: za-ndoh
diagram:
  summary: 'Step by step, one medicine at a time.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Angina' }]
  specialties: [Cardiology, General practice]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-cardio/an1]
    a: [za-cardio/an2]
    c1: [za-cardio/an2]
    b: [za-cardio/an2]
    c2: [za-cardio/an2]
    n: [za-cardio/an2]
    ref: [za-cardio/an3]
    go: [za-cardio/an1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Stable angina' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Chest pain on effort: aspirin, statin,<br/>nitrate under the tongue"] --> a["Beta-blocker"]
  a --> c1{"Pain controlled?"}
  c1 -->|no| b["Add amlodipine"]
  c1 -->|yes| go["Continue"]
  b --> c2{"Pain controlled?"}
  c2 -->|yes| go
  c2 -->|no| n["Add a long-acting nitrate<br/>with a daily gap"]
  n -->|still pain| ref["Cardiology"]
```

Point at a box to see the recommendation behind it.

Pain at rest or getting worse is [unstable](../heart-attack-no-st-elevation/) and an emergency.
