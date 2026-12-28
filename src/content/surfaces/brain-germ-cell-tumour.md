---
title: 'Germ cell tumour in the brain'
license: nci-text
diagram:
  summary: 'Children and young people with great thirst or double vision.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Central nervous system germ cell tumor' }]
  specialties: [Oncology, Neurosurgery, Paediatrics]
  systems: [Nervous system, Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: [nci-cns-gct/a]
    test: [nci-cns-gct/b]
    mark: [nci-cns-gct/b, nci-cns-gct/d]
    non: [nci-cns-gct/d]
    bio: [nci-cns-gct/b]
    ger: [nci-cns-gct/c]
    ter: [nci-cns-gct/e]
    lump: [nci-cns-gct/d]
    back: [nci-cns-gct/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Germ cell tumour in the brain' }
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
  start["Great thirst, eyes cannot look up,<br/>early puberty, headache"] --> test["MRI of brain and spine; AFP and beta-hCG<br/>in blood and spinal fluid"]
  test --> mark{"Markers<br/>high?"}
  mark -->|yes| non["Chemotherapy, then<br/>radiation"]
  mark -->|no| bio{"Biopsy?"}
  bio -->|germinoma| ger["Chemotherapy and radiation,<br/>or radiation: mostly cured"]
  bio -->|teratoma| ter["Surgery"]
  non --> lump["Lump that grows on:<br/>surgery"]
  ger --> back["Hormone checks for life; if it returns,<br/>chemotherapy, stem cells"]
  ter --> back
  lump --> back
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Eyes that cannot look up, using the markers without biopsy and the good outlook are general knowledge.
