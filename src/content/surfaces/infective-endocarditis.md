---
title: 'Infection of a heart valve'
license: za-ndoh
diagram:
  summary: 'Blood cultures before antibiotics.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Infective endocarditis' }]
  specialties: [Cardiology, Infectious diseases]
  systems: [Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-cardio/en1]
    cul: [za-cardio/en1]
    v: [za-cardio/en2, za-cardio/en3]
    nat: [za-cardio/en2]
    pro: [za-cardio/en3]
    ref: [za-cardio/en4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Infection of a heart valve' }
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
  start["Fever with a new murmur<br/>or a damaged valve"] --> cul["3 sets of blood cultures<br/>before antibiotics"]
  cul --> v{"Artificial valve?"}
  v -->|no| nat["Ampicillin, gentamicin and<br/>cloxacillin or cefazolin"]
  v -->|yes| pro["Vancomycin, rifampicin,<br/>gentamicin, 6 weeks"]
  nat --> ref["Echocardiogram; cardiology<br/>for every case"]
  pro --> ref
```

Point at a box to see the recommendation behind it.

People with a high-risk heart condition take amoxicillin 2 g one hour before dental work that can cause bleeding.
