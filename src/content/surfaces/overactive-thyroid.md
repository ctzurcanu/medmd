---
title: 'Overactive thyroid'
license: za-ndoh
diagram:
  summary: 'Tests and first treatment of Graves disease.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hyperthyroidism' }, { name: 'Graves disease' }]
  specialties: [Endocrinology, General practice]
  systems: [Endocrine system, Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    res: [za-endo/o1]
    no: [za-endo/o1]
    storm: none
    em: none
    car: [za-endo/o2]
    end1: [za-endo/o2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Overactive thyroid' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:storm', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Weight loss, tremor,<br/>fast heartbeat"] --> res{"TSH low, and T4<br/>or T3 high?"}
  res -->|no| no["Another cause"]
  res -->|yes| storm{"Fever, confusion or<br/>heart failure?"}
  storm -->|yes| em["Thyroid storm:<br/>emergency"]
  storm -->|no| car["Beta-blocker; carbimazole<br/>in Graves disease"]
  car --> end1["12–18 months; then radioiodine or<br/>surgery if it returns"]
```

Point at a box to see the recommendation behind it.

See [thyroid storm](../thyroid-storm/). Fever or sore throat on carbimazole needs a blood count at once; that is general knowledge, as are radioiodine and surgery here.
