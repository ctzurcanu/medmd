---
title: 'Pus in the chest or lung'
license: za-ndoh
diagram:
  summary: 'Drain an empyema; treat an abscess for weeks.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Empyema' }, { name: 'Lung abscess' }]
  specialties: [Pulmonology, Thoracic surgery]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    w: [za-resp/e1, za-resp/e2]
    tap: [za-resp/e1]
    dr: [za-resp/e1]
    cap: [za-resp/e1]
    abs: [za-resp/e2]
    ref: [za-resp/e3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pus in the chest or lung' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pneumonia that does<br/>not get better"] --> w{"X-ray or<br/>ultrasound?"}
  w -->|fluid around the lung| tap{"Pus, germs or<br/>pH under 7.2?"}
  tap -->|yes| dr["Drain early<br/>and completely"]
  tap -->|no| cap["Go on treating<br/>the pneumonia"]
  w -->|hollow in the lung| abs["Antibiotics 4–6 weeks,<br/>physiotherapy"]
  dr --> ref["Surgeon if pockets remain<br/>or no answer"]
  abs --> ref
```

Point at a box to see the recommendation behind it.

Tuberculosis and cancer can look the same.
