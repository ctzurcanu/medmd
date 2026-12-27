---
title: 'Low calcium in the blood'
license: za-ndoh
diagram:
  summary: 'Cramps and a long QT need calcium by vein.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hypocalcaemia' }]
  specialties: [Endocrinology, Emergency medicine, Internal medicine]
  systems: [Endocrine system, Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-endo/l1]
    bad: [za-endo/l1]
    iv: [za-endo/l1]
    mg: [za-endo/l1]
    para: [za-endo/l2]
    alf: [za-endo/l2]
    oth: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Low calcium in the blood' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:bad', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Calcium low after correction:<br/>ECG, magnesium"] --> bad{"Cramps, seizures<br/>or long QT?"}
  bad -->|yes| iv["Calcium gluconate by vein with<br/>ECG, then infusion"]
  bad -->|no| para{"Parathyroid<br/>hormone low?"}
  iv --> mg["Correct magnesium"]
  mg --> para
  para -->|yes| alf["Alfacalcidol<br/>and calcium"]
  para -->|no| oth["Vitamin D, kidneys"]
```

Point at a box to see the recommendation behind it.

It often follows an operation on the thyroid.
