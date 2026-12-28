---
title: 'Pituitary tumour'
license: nci-text
diagram:
  summary: 'Usually not cancer: hormones and eyesight decide.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Pituitary neoplasms' }]
  specialties: [Endocrinology, Neurosurgery]
  systems: [Endocrine system, Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    test: none
    eye: none
    now: [nci-pituitary/a]
    horm: [nci-pituitary/a, nci-pituitary/b, nci-pituitary/c]
    non: [nci-pituitary/a]
    prl: [nci-pituitary/b]
    oth: [nci-pituitary/c]
    fu: [nci-pituitary/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pituitary tumour' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Headache, loss of sight at the sides,<br/>or signs of a hormone"] --> test["MRI, all pituitary hormones,<br/>visual field test"]
  test --> eye{"Sudden headache or<br/>loss of sight?"}
  eye -->|yes| now["Hospital today:<br/>steroid, surgeon"]
  eye -->|no| horm{"Which hormone<br/>is made?"}
  horm -->|none| non["Small: watch. Large or pressing on<br/>the eye nerve: surgery"]
  horm -->|prolactin| prl["Tablets first"]
  horm -->|"ACTH, growth hormone, TSH"| oth["Surgery through the nose;<br/>then medicine or radiation"]
  non --> fu["MRI, hormones and eyes<br/>for years"]
  prl --> fu
  oth --> fu
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Signs, tests, the emergency and watching small tumours are general knowledge. See [raised prolactin](../raised-prolactin/), [acromegaly](../acromegaly/) and [Cushing syndrome](../cushing-syndrome/).
