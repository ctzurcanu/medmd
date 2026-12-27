---
title: 'Choking child'
license: za-ndoh
diagram:
  summary: 'Cough, back blows, or resuscitation.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Foreign body in the airway' }]
  specialties: [Paediatrics, Emergency medicine]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [za-kid-em/f1]
    con: [za-kid-em/f3]
    cpr: [za-kid-em/f3]
    cou: [za-kid-em/f1]
    let: [za-kid-em/f1]
    age: [za-kid-em/f2]
    baby: [za-kid-em/f2]
    kid: [za-kid-em/f2]
    out: [za-kid-em/f3]
    look: [za-kid-em/f3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Choking child' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: trachea, label: Windpipe, latin: 'trachea', select: ['LOCAL:male:trachea'], view: front }
links:
  - { from: 'box:start', to: trachea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child may have breathed<br/>in an object"] --> con{"Responsive?"}
  con -->|no| cpr["Resuscitate; no blind<br/>finger sweep"]
  con -->|yes| cou{"Can cough<br/>or breathe?"}
  cou -->|yes| let["Let the child cough,<br/>oxygen, urgent referral"]
  cou -->|no| age{"Under 1 year?"}
  age -->|yes| baby["5 back blows,<br/>5 chest thrusts"]
  age -->|no| kid["5 abdominal<br/>thrusts"]
  baby --> out{"Out?"}
  kid --> out
  out -->|no| con
  out -->|yes| look["Airway is looked<br/>at in every case"]
```

Point at a box to see the recommendation behind it.

The age limit of 1 year for "baby" is general knowledge.
