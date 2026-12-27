---
title: 'Lymphoma of the brain'
license: cc-by-4.0
diagram:
  summary: 'Biopsy before steroids.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Primary central nervous system lymphoma' }]
  specialties: [Oncology, Neurology, Haematology]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [eha-pcnsl-2024/ster]
    dang: none
    st: [eha-pcnsl-2024/ster]
    bio: [eha-pcnsl-2024/bio, eha-pcnsl-2024/ster]
    stage: [eha-pcnsl-2024/eye, eha-pcnsl-2024/sys]
    fit: [eha-pcnsl-2024/fit]
    mtx: [eha-pcnsl-2024/mtx]
    soft: [eha-pcnsl-2024/mtx]
    cons: [eha-pcnsl-2024/cons]
    main: [eha-pcnsl-2024/cons]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Lymphoma of the brain' }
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
  start["MRI looks like<br/>lymphoma"] --> dang{"Life in danger<br/>from pressure?"}
  dang -->|yes| st["Steroid now; biopsy may have<br/>to be repeated"]
  dang -->|no| bio["Biopsy first,<br/>no steroid"]
  st --> bio
  bio --> stage["Eyes, spinal fluid,<br/>scan of the body"]
  stage --> fit{"Fit for strong<br/>treatment?"}
  fit -->|yes| mtx["High-dose methotrexate<br/>combination"]
  mtx --> cons["Own stem cells<br/>or radiation"]
  fit -->|no| soft["Gentler methotrexate<br/>plan"]
  soft --> main["Maintenance<br/>for some"]
```

Point at a box to see the recommendation behind it.

Steroids when life is in danger are general knowledge.
