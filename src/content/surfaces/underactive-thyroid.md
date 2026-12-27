---
title: 'Underactive thyroid'
license: za-ndoh
diagram:
  summary: 'Read TSH and T4 together.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hypothyroidism' }]
  specialties: [Endocrinology, General practice]
  systems: [Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    res: [za-endo/t1, za-endo/t2]
    pit: [za-endo/t2]
    h: [za-endo/t3]
    low: [za-endo/t3]
    full: [za-endo/t3]
    chk: [za-endo/t4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Underactive thyroid' }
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
  start["Tired, cold, gaining weight:<br/>TSH and T4"] --> res{"Result?"}
  res -->|T4 low, TSH<br/>not high| pit["Pituitary? Check cortisol;<br/>hydrocortisone first"]
  res -->|TSH high,<br/>T4 low| h{"Heart disease<br/>or old age?"}
  h -->|yes| low["Levothyroxine 25 µg,<br/>more every 4 weeks"]
  h -->|no| full["Levothyroxine 100 µg"]
  low --> chk["Check after<br/>2–3 months"]
  full --> chk
```

Point at a box to see the recommendation behind it.

Raised TSH with normal T4 is not covered here.
