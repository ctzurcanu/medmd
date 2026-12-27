---
title: 'Anaphylaxis'
license: za-ndoh
diagram:
  summary: 'Adrenaline into the thigh comes first.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Anaphylaxis' }]
  specialties: [Emergency medicine, Allergology]
  systems: [Immune system, Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-emerg/an1]
    adr: [za-emerg/an1]
    b: [za-emerg/an1, za-emerg/an2, za-emerg/an3]
    again: [za-emerg/an1]
    bp: [za-emerg/an2]
    whe: [za-emerg/an3]
    aft: [za-emerg/an4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Anaphylaxis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
      - { id: femur, label: Thigh bone, latin: 'femur', select: ['TA98BODY:A02.5.04.001'], view: front }
links:
  - { from: 'box:whe', to: lungs, type: shown-on-body }
  - { from: 'box:adr', to: femur, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Allergic reaction with trouble breathing,<br/>low blood pressure or fainting"] --> adr["Adrenaline 0.5 mg into<br/>the outer thigh"]
  adr --> b{"Better after<br/>5 minutes?"}
  b -->|no| again["Adrenaline again,<br/>every 5 minutes"]
  again --> bp["Fluid by vein; then<br/>adrenaline infusion"]
  again --> whe["Wheeze: salbutamol<br/>and ipratropium"]
  b -->|yes| aft["Hydrocortisone, antihistamine;<br/>keep watching"]
  bp --> aft
  whe --> aft
```

Point at a box to see the recommendation behind it.

The dose is for adults: 0.5 ml of adrenaline 1 mg/ml. Antihistamines and steroids never replace adrenaline.
