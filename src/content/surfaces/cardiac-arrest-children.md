---
title: 'Cardiac arrest in children'
license: za-ndoh
diagram:
  summary: 'Breaths, compressions, and the rhythm.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cardiac arrest' }]
  specialties: [Paediatrics, Emergency medicine]
  systems: [Cardiovascular system, Respiratory system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [za-kid-em/a1]
    cpr: [za-kid-em/a1]
    rh: [za-kid-em/a2, za-kid-em/a3]
    sh: [za-kid-em/a3]
    adr: [za-kid-em/a2]
    two: [za-kid-em/a2, za-kid-em/a3]
    back: [za-kid-em/a5]
    care: [za-kid-em/a4]
    stop: [za-kid-em/a5]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cardiac arrest in children' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:rh', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Not breathing, no pulse:<br/>call for help"] --> cpr["Bag and mask; compressions<br/>15 to 2 breaths"]
  cpr --> rh{"Shockable<br/>rhythm?"}
  rh -->|yes| sh["Shock 4 J/kg; adrenaline<br/>after the third"]
  rh -->|no| adr["Adrenaline 10 µg/kg<br/>every 4 minutes"]
  sh --> two["2 minutes of<br/>compressions"]
  adr --> two
  two --> back{"Pulse back?"}
  back -->|no| rh
  back -->|yes| care["Intensive care: oxygen,<br/>blood pressure, sugar"]
  back -->|no for 20 minutes| stop["Consider<br/>stopping"]
```

Point at a box to see the recommendation behind it.

One helper alone gives 30 compressions to 2 breaths. Go on longer after cold, drowning or poisoning. For adults see [cardiac arrest in adults](../cardiac-arrest-adults/).
