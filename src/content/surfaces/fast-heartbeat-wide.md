---
title: 'Fast heartbeat with wide QRS'
license: za-ndoh
diagram:
  summary: 'Treat as coming from the ventricles.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Ventricular tachycardia' }, { name: 'Torsades de pointes' }]
  specialties: [Cardiology, Emergency medicine]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-cardio/wi1]
    p: none
    cpr: none
    reg: [za-cardio/wi1, za-cardio/wi2, za-cardio/wi3]
    vt: [za-cardio/wi1]
    ir: [za-cardio/wi2]
    tor: [za-cardio/wi3]
    ref: [za-cardio/wi4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fast heartbeat with wide QRS' }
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
  start["Fast heartbeat, wide QRS:<br/>no verapamil or adenosine"] --> p{"Pulse?"}
  p -->|no| cpr["Cardiac arrest"]
  p -->|yes| reg{"Pattern?"}
  reg -->|regular| vt["Cardioversion 200 J, then 360 J;<br/>then amiodarone"]
  reg -->|irregular| ir["Cardioversion"]
  reg -->|twisting, long QT| tor["Magnesium 2 g; potassium;<br/>stop the cause"]
  vt --> ref["Cardiology"]
  ir --> ref
  tor --> ref
```

Point at a box to see the recommendation behind it.

Without a pulse go to [cardiac arrest](../cardiac-arrest-adults/).
