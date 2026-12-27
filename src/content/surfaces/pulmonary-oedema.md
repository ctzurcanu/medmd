---
title: 'Sudden fluid in the lungs'
license: za-ndoh
diagram:
  summary: 'Oxygen, nitrate and furosemide.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Pulmonary oedema' }, { name: 'Heart failure' }]
  specialties: [Emergency medicine, Cardiology]
  systems: [Cardiovascular system, Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-emerg/pu1]
    nit: [za-emerg/pu1]
    fl: [za-emerg/pu2]
    fur: [za-emerg/pu2]
    b: [za-emerg/pu2]
    more: [za-emerg/pu2]
    ref: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sudden fluid in the lungs' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
  - { from: 'box:ref', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sudden breathlessness, wet lungs:<br/>sit up, oxygen; no morphine"] --> nit["Nitrate, unless blood<br/>pressure is low"]
  nit --> fl{"Too much fluid?"}
  fl -->|yes| fur["Furosemide 40 mg<br/>by vein"]
  fl -->|no| ref["Find the cause;<br/>intensive care"]
  fur --> b{"Better in<br/>20–30 minutes?"}
  b -->|no| more["Furosemide 80 mg"]
  more --> ref
  b -->|yes| ref
```

Point at a box to see the recommendation behind it.

Causes to look for are a heart attack, fast heartbeat, very high blood pressure and failing kidneys.
