---
title: 'A lump in the thyroid'
license: cc-by-nc-4.0
diagram:
  summary: 'Ultrasound, needle test and follow-up.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Thyroid nodule' }]
  specialties: [Endocrinology, Radiology, General practice]
  systems: [Endocrine system]
  stages: [Diagnosis, Follow-up]
  patients: [Adults]
  boxes:
    start: [kta-nodule-2023/tsh]
    t: none
    scan: none
    us: [kta-nodule-2023/us]
    no: [kta-nodule-2023/none]
    fna: [kta-nodule-2023/fna]
    ben: [kta-nodule-2023/hi, kta-nodule-2023/lo]
    again: [kta-nodule-2023/cnb]
    op: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A lump in the thyroid' }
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
  start["Lump in the<br/>thyroid: TSH"] --> t{"TSH low?"}
  t -->|yes| scan["Overactive nodule?<br/>Isotope scan"]
  t -->|no| us{"Suspicious on ultrasound<br/>and large enough?"}
  us -->|no| no["Few or no<br/>more checks"]
  us -->|yes| fna{"Needle test?"}
  fna -->|benign| ben["Ultrasound in 12 months, or<br/>12–24 if low suspicion"]
  fna -->|unclear| again["Repeat, or a<br/>thicker needle"]
  fna -->|cancer likely| op["Thyroid team"]
```

Point at a box to see the recommendation behind it.

Size limits for the needle test differ by country. The first question and the last box are general knowledge, not taken from the part that was read.
