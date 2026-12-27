---
title: 'Neuroblastoma'
license: nci-text
diagram:
  summary: 'From only watching to the strongest treatment.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Neuroblastoma' }]
  specialties: [Oncology, Paediatrics]
  systems: [Nervous system, Endocrine system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: none
    risk: none
    low: [nci-neuroblastoma/a]
    mid: [nci-neuroblastoma/b]
    ms: [nci-neuroblastoma/d]
    ind: [nci-neuroblastoma/c]
    con: [nci-neuroblastoma/c]
    main: [nci-neuroblastoma/c]
    rel: [nci-neuroblastoma/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Neuroblastoma' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: adrenals, label: Adrenal glands, latin: 'glandulae suprarenales', select: ['ZA:Suprarenal gland.l', 'ZA:Suprarenal gland.r'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:start', to: adrenals, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Lump in the belly or chest: urine test,<br/>MIBG scan, biopsy with MYCN"] --> risk{"Risk<br/>group?"}
  risk -->|low| low["Surgery and watching;<br/>some infants only watched"]
  risk -->|intermediate| mid["Chemotherapy, with or<br/>without surgery"]
  risk -->|"infant, stage MS"| ms["Watch when well;<br/>otherwise chemotherapy"]
  risk -->|high| ind["Chemotherapy<br/>and surgery"]
  ind --> con["High-dose chemotherapy with stem<br/>cells twice, then radiation"]
  con --> main["Dinutuximab, GM-CSF<br/>and isotretinoin"]
  main -->|it returns| rel["Chemotherapy with dinutuximab,<br/>or MIBG treatment"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. The tests are listed on the same site under diagnosis.
