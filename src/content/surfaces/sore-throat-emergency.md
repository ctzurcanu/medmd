---
title: 'Sore throat with drooling or a locked jaw'
license: za-ndoh
diagram:
  summary: 'Epiglottitis and abscess beside the tonsil.'
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Epiglottitis' }, { name: 'Peritonsillar abscess' }]
  specialties: [Otorhinolaryngology, Emergency medicine]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    air: [za-ent/ep]
    ep: [za-ent/ep]
    one: [za-ent/pt]
    abs: [za-ent/pt]
    ref: [za-ent/pr]
    oth: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sore throat with drooling or a locked jaw' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: trachea, label: Windpipe, latin: 'trachea', select: ['LOCAL:male:trachea'], view: front }
links:
  - { from: 'box:air', to: trachea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Severe sore throat, drooling,<br/>muffled voice"] --> air{"Noisy breathing or<br/>sitting forward?"}
  air -->|yes| ep["Epiglottitis: airway expert now,<br/>oxygen, ceftriaxone"]
  air -->|no| one{"One side, tonsil pushed in,<br/>jaw hard to open?"}
  one -->|yes| abs["Abscess: drain it;<br/>amoxicillin/clavulanic acid"]
  one -->|no| oth["See sore throat"]
  abs --> ref["Ear, nose and<br/>throat specialist"]
```

Point at a box to see the recommendation behind it.

Do not upset the patient or look deep into the throat when the airway is at risk; that is general knowledge. See [strep throat](../strep-throat/).
