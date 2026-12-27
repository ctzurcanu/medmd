---
title: 'Cushing syndrome'
license: cc-by-nc-4.0
diagram:
  summary: 'Too much cortisol: how to be sure, and where it comes from.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cushing syndrome' }]
  specialties: [Endocrinology]
  systems: [Endocrine system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: none
    ster: none
    stop: none
    two: [kes-cushing-2026/two, kes-cushing-2026/which, kes-cushing-2026/cut]
    no1: [kes-cushing-2026/two]
    acth: [kes-cushing-2026/acth]
    adr: [kes-cushing-2026/acth]
    mri: [kes-cushing-2026/mri]
    see: [kes-cushing-2026/mri, kes-cushing-2026/ipss]
    pit: [kes-cushing-2026/mri]
    ipss: [kes-cushing-2026/ipss]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cushing syndrome' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: adrenals, label: Adrenal glands, latin: 'glandulae suprarenales', select: ['ZA:Suprarenal gland.l', 'ZA:Suprarenal gland.r'], view: front, around: [skeletal, urinary] }
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:adr', to: adrenals, type: shown-on-body }
  - { from: 'box:mri', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Round face, purple stripes, thin skin,<br/>weak thighs, high pressure"] --> ster{"Takes steroids in<br/>any form?"}
  ster -->|yes| stop["That is the cause; never<br/>stop suddenly"]
  ster -->|no| two{"Two of the three tests<br/>abnormal?"}
  two -->|no| no1["Unlikely; repeat if<br/>signs increase"]
  two -->|yes| acth{"ACTH?"}
  acth -->|low| adr["CT of the<br/>adrenal glands"]
  acth -->|normal or high| mri["MRI of<br/>the pituitary"]
  mri --> see{"Clear tumour of<br/>6 mm or more?"}
  see -->|yes| pit["Pituitary: surgery<br/>in a centre"]
  see -->|no| ipss["Blood from the pituitary veins,<br/>or look for a tumour elsewhere"]
```

Point at a box to see the recommendation behind it.

Signs, the question about steroids and surgery are general knowledge. Tests: 24-hour urine, late-night saliva, 1 mg dexamethasone.
