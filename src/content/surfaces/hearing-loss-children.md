---
title: 'Hearing loss in children'
license: cc-by-4.0
diagram:
  summary: 'Every month counts for speech.'
  topic: "Eyes, ears, nose and teeth"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Hearing loss' }]
  specialties: [Otorhinolaryngology, Paediatrics]
  systems: [Sense organs]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: none
    test: none
    fluid: [sbo-hear-2022/glue]
    wait: [sbo-hear-2022/glue]
    tube: [sbo-hear-2022/tube, sbo-hear-2022/ad]
    ha: [sbo-hear-2022/aid]
    enough: [sbo-hear-2022/ci]
    ci: [sbo-hear-2022/ci, sbo-hear-2022/both, sbo-hear-2022/one]
    go: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Hearing loss in children' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: cochlea, label: Cochlea (inner ear), latin: 'cochlea', select: ['ZA:collection:Cochlea'] }
links:
  - { from: 'box:start', to: cochlea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Failed the test after birth, or<br/>speaks late, does not react"] --> test["Hearing test by<br/>3 months of age"]
  test --> fluid{"Fluid behind<br/>the eardrum?"}
  fluid -->|yes| wait["Look again<br/>after 3 months"]
  wait -->|still there| tube["Small tubes when<br/>hearing is reduced"]
  fluid -->|"no, inner ear"| ha["Hearing aids by<br/>6 months of age"]
  ha --> enough{"Enough<br/>for speech?"}
  enough -->|yes| go["Speech therapy,<br/>checks for life"]
  enough -->|no| ci["Cochlear implant, best before<br/>1 year, both sides"]
  ci --> go
```

Point at a box to see the recommendation behind it.

The limits of 3 and 6 months and speech therapy are general knowledge. Sign language is a full language and helps too. After meningitis test at once.
