---
title: 'Fast heartbeat with narrow QRS'
license: za-ndoh
diagram:
  summary: 'Regular or irregular decides.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Supraventricular tachycardia' }, { name: 'Atrial flutter' }, { name: 'Atrial fibrillation' }]
  specialties: [Cardiology, Emergency medicine]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    un: [za-cardio/na2]
    dc: [za-cardio/na2]
    reg: [za-cardio/na1]
    val: [za-cardio/na1]
    ade: [za-cardio/na1]
    af: [za-cardio/na3]
    fl: [za-cardio/na2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fast heartbeat with narrow QRS' }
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
  start["Fast heartbeat,<br/>narrow QRS"] --> un{"Shock, chest pain or<br/>heart failure?"}
  un -->|yes| dc["Electrical<br/>cardioversion"]
  un -->|no| reg{"Regular?"}
  reg -->|irregular| af["Atrial fibrillation: slow the rate,<br/>prevent clots"]
  reg -->|regular| val["Modified Valsalva"]
  val -->|no effect| ade["Adenosine 6 mg, then<br/>12 mg twice"]
  ade -->|flutter waves| fl["Flutter:<br/>cardioversion"]
```

Point at a box to see the recommendation behind it.

See [preventing stroke in atrial fibrillation](../atrial-fibrillation-stroke-prevention/).
