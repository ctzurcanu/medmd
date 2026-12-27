---
title: 'Myelodysplastic syndrome'
license: nci-text
diagram:
  summary: 'Support, slow it down, or cure.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Myelodysplastic syndrome' }]
  specialties: [Oncology, Haematology]
  systems: [Blood]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    supp: [nci-mds/a]
    del: [nci-mds/b]
    len: [nci-mds/b]
    risk: [nci-mds/d]
    aza: [nci-mds/d]
    other: [nci-mds/c]
    trans: [nci-mds/f]
    don: [nci-mds/f]
    aml: [nci-mds/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Myelodysplastic syndrome' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Too few blood cells from<br/>a sick marrow"] --> supp["Transfusions, growth factors,<br/>antibiotics; remove iron"]
  supp --> del{"del(5q)<br/>change?"}
  del -->|yes| len["Lenalidomide"]
  del -->|no| risk{"High<br/>risk?"}
  risk -->|no| other["Go on; perhaps calm<br/>the immune system"]
  risk -->|yes| trans{"Fit, and a<br/>donor found?"}
  trans -->|yes| don["Donor stem cell transplant,<br/>which can cure"]
  trans -->|no| aza["Azacitidine or<br/>decitabine"]
  aza -->|many blasts| aml["Chemotherapy as for acute<br/>myeloid leukaemia"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Splitting by risk is general knowledge.
