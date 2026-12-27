---
title: 'Anaplastic thyroid cancer'
license: cc-by-4.0
diagram:
  summary: 'A fast-growing lump in the neck: days count.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Anaplastic thyroid carcinoma' }]
  specialties: [Oncology, Endocrinology]
  systems: [Endocrine system]
  stages: [Treatment]
  patients: [Adults, Older people]
  boxes:
    start: none
    bio: [lats-atc-2026/braf]
    air: [lats-atc-2026/tra]
    sec: [lats-atc-2026/tra]
    res: [lats-atc-2026/surg, lats-atc-2026/deb]
    op: [lats-atc-2026/surg]
    rt: [lats-atc-2026/rt]
    braf: [lats-atc-2026/braf]
    dt: [lats-atc-2026/dt]
    len: [lats-atc-2026/len]
    pal: [lats-atc-2026/pal]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Anaplastic thyroid cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Neck lump that grows within weeks,<br/>hoarse, trouble swallowing"] --> air{"Airway in<br/>danger?"}
  air -->|yes| sec["Secure it; tracheostomy<br/>only if really needed"]
  air -->|no| bio["This week: biopsy, BRAF test,<br/>CT or PET of the body"]
  sec --> bio
  bio --> res{"No spread, and all<br/>can be removed?"}
  res -->|yes| op["Surgery"]
  op --> rt["Radiotherapy soon, with<br/>or without chemotherapy"]
  res -->|no| braf{"BRAF V600E<br/>changed?"}
  braf -->|yes| dt["Dabrafenib and trametinib;<br/>surgery may become possible"]
  braf -->|no| len["Lenvatinib and pembrolizumab,<br/>or a study"]
  bio --> pal["Palliative care and talk about<br/>wishes from the first day"]
```

Point at a box to see the recommendation behind it.

First signs and palliative care from the first day are partly general knowledge. For the common kinds see [thyroid cancer](../thyroid-cancer/).
