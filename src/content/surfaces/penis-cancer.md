---
title: 'Cancer of the penis'
license: nci-text
diagram:
  summary: 'Save as much as is safe.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Penile cancer' }]
  specialties: [Oncology, Urology]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Men]
  boxes:
    start: none
    st: none
    zero: [nci-penis/a]
    fore: [nci-penis/b]
    one: [nci-penis/b]
    two: [nci-penis/c, nci-penis/d]
    four: [nci-penis/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer of the penis' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Sore, lump or bleeding under<br/>the foreskin: biopsy"] --> st{"Stage?"}
  st -->|0| zero["Cream, laser, freezing<br/>or Mohs surgery"]
  st -->|I, foreskin only| fore["Circumcision and<br/>local removal"]
  st -->|I, elsewhere| one["Part of the penis removed,<br/>or radiation"]
  st -->|II–III| two["Removal, with groin nodes<br/>in stage III"]
  st -->|IV| four["Surgery or radiation<br/>for relief"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
