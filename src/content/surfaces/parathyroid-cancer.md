---
title: 'Parathyroid cancer'
license: nci-text
diagram:
  summary: 'Very high calcium and a lump in the neck.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Parathyroid neoplasms' }]
  specialties: [Oncology, Endocrinology]
  systems: [Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-parathyroid/a]
    sus: none
    usual: none
    cal: [nci-parathyroid/b, nci-parathyroid/c]
    spr: [nci-parathyroid/d, nci-parathyroid/e]
    bloc: [nci-parathyroid/d]
    rem: [nci-parathyroid/e]
    fu: [nci-parathyroid/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Parathyroid cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["High calcium and high<br/>parathyroid hormone"] --> sus{"Very high calcium,<br/>lump or hoarse?"}
  sus -->|no| usual["Mostly a harmless<br/>overactive gland"]
  sus -->|yes| cal["Lower the calcium first: fluids<br/>into a vein, medicines"]
  cal --> spr{"Spread<br/>on scans?"}
  spr -->|no| bloc["Remove the gland and the tissue<br/>around it in one piece"]
  spr -->|yes| rem["Remove what can be removed;<br/>keep treating the calcium"]
  bloc --> fu["Calcium checks<br/>for life"]
  rem --> fu
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. What makes cancer more likely is general knowledge. See [high calcium](../high-calcium/).
