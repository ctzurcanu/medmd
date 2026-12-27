---
title: 'Slow heartbeat and heart block'
license: za-ndoh
diagram:
  summary: 'Who needs atropine and a pacemaker.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Atrioventricular block' }, { name: 'Bradycardia' }]
  specialties: [Cardiology, Emergency medicine]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    sick: [za-cardio/sl1]
    atr: [za-cardio/sl1]
    blk: [za-cardio/sl2]
    ref: [za-cardio/sl2]
    look: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Slow heartbeat and heart block' }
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
  start["Slow heartbeat: ECG"] --> sick{"Faint, low blood pressure<br/>or breathless?"}
  sick -->|yes| atr["Atropine 0.6–1.2 mg by vein,<br/>can be repeated"]
  sick -->|no| blk{"Second or third degree block,<br/>or under 40 a minute?"}
  atr --> ref["Cardiology: pacemaker"]
  blk -->|yes| ref
  blk -->|no| look["Medicines, potassium,<br/>thyroid"]
```

Point at a box to see the recommendation behind it.

The causes in the last box are general knowledge, not taken from the part that was read.
