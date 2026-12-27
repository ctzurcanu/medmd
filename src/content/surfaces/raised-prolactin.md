---
title: 'Raised prolactin'
license: za-ndoh
diagram:
  summary: 'Exclude simple causes first.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hyperprolactinaemia' }, { name: 'Prolactinoma' }]
  specialties: [Endocrinology, Gynaecology]
  systems: [Endocrine system, Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    vis: [za-endo/p3]
    urg: [za-endo/p3]
    sec: [za-endo/p1]
    tx: [za-endo/p1]
    mri: [za-endo/p2]
    bro: [za-endo/p2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Raised prolactin' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:mri', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Prolactin raised"] --> vis{"Vision worse or<br/>sudden headache?"}
  vis -->|yes| urg["Hospital now"]
  vis -->|no| sec{"Pregnant, on medicines, underactive<br/>thyroid or kidney failure?"}
  sec -->|yes| tx["Deal with that"]
  sec -->|no| mri["Scan of the<br/>pituitary"]
  mri --> bro["Prolactinoma: bromocriptine,<br/>check after 4 weeks"]
```

Point at a box to see the recommendation behind it.

Medicines for psychosis and nausea are common causes.
