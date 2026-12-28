---
title: 'Astrocytoma in children'
license: nci-text
diagram:
  summary: 'Slow or fast: two very different illnesses.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Astrocytoma' }]
  specialties: [Oncology, Neurosurgery, Paediatrics]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: none
    nf: [nci-child-glioma/d]
    watch: [nci-child-glioma/d]
    op: [nci-child-glioma/a, nci-child-glioma/e]
    grade: [nci-child-glioma/a, nci-child-glioma/c]
    all: [nci-child-glioma/a]
    see: [nci-child-glioma/a]
    more: [nci-child-glioma/b]
    hi: [nci-child-glioma/c]
    back: [nci-child-glioma/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Astrocytoma in children' }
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
  start["Morning headache with vomiting, seizure, squint,<br/>unsteady: MRI"] --> nf{"Neurofibromatosis type 1<br/>and no complaints?"}
  nf -->|yes| watch["Watch with MRI and<br/>eye tests, no biopsy"]
  nf -->|no| op["Surgery or biopsy;<br/>gene test"]
  op --> grade{"Low or<br/>high grade?"}
  grade -->|low| all{"All<br/>removed?"}
  all -->|yes| see["Only MRI<br/>checks"]
  all -->|no| more["Watch, chemotherapy, or medicine<br/>against BRAF; radiation later"]
  grade -->|high| hi["Radiation, with or without<br/>chemotherapy; a study"]
  see --> back["Returns: surgery again,<br/>targeted medicine, a study"]
  more --> back
  hi --> back
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Squint is general knowledge.
