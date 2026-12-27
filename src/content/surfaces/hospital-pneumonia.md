---
title: 'Pneumonia caught in hospital'
license: za-ndoh
diagram:
  summary: 'Broad first, then narrow, 7 days.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hospital-acquired pneumonia' }]
  specialties: [Pulmonology, Infectious diseases, Intensive care]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-inf/h1]
    res: [za-inf/h2]
    car: [za-inf/h2]
    pip: [za-inf/h2]
    cul: [za-inf/h3]
    nar: [za-inf/h3]
    rev: [za-inf/h1]
    end1: [za-inf/h3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pneumonia caught in hospital' }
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
  start["New shadow and fever after 48 hours<br/>in hospital: blood and sputum cultures"] --> res{"High resistance<br/>here?"}
  res -->|no| pip["Piperacillin-tazobactam with<br/>amikacin, or cefepime"]
  res -->|yes| car["Meropenem or<br/>imipenem"]
  pip --> cul{"Bacteria<br/>found?"}
  car --> cul
  cul -->|yes| nar["Narrowest antibiotic<br/>that works"]
  cul -->|no| rev["Is it really<br/>pneumonia?"]
  nar --> end1["Stop after<br/>7 days"]
```

Point at a box to see the recommendation behind it.

Imipenem is avoided in people with fits. For pneumonia from outside see [pneumonia in adults](../pneumonia-adults/).
