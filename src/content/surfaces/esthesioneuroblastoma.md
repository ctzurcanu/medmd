---
title: 'Esthesioneuroblastoma'
license: nci-text
diagram:
  summary: 'A tumour of the nerves of smell.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Esthesioneuroblastoma' }]
  specialties: [Oncology, Otorhinolaryngology]
  systems: [Sense organs]
  stages: [Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: [nci-esthesio/a]
    test: [nci-esthesio/b]
    st: [nci-esthesio/c, nci-esthesio/d, nci-esthesio/e, nci-esthesio/f]
    sa: [nci-esthesio/c]
    sb: [nci-esthesio/d]
    sc: [nci-esthesio/e]
    sd: [nci-esthesio/f]
    fu: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Esthesioneuroblastoma' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: nose, label: Lining of the nose, latin: 'tunica mucosa nasi', select: ['ZA:Mucosa of nasal cavity'], view: front }
links:
  - { from: 'box:start', to: nose, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Blocked nose with nosebleeds<br/>and loss of smell"] --> test["Look inside, MRI,<br/>PET-CT, biopsy"]
  test --> st{"How far?"}
  st -->|"A, only the nose"| sa["Surgery; radiation if<br/>something remains"]
  st -->|"B, also the sinuses"| sb["Surgery, then<br/>radiation"]
  st -->|"C, eye or brain"| sc["Chemotherapy, radiation or both,<br/>then surgery"]
  st -->|"D, lymph nodes or distant"| sd["Chemotherapy, surgery, radiation<br/>also where it spread"]
  sa --> fu["Checks for many years:<br/>it can return late"]
  sb --> fu
  sc --> fu
  sd --> fu
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. What the stages mean and the late return are general knowledge.
