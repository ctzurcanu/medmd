---
title: 'Thyroid cancer'
license: nci-text
diagram:
  summary: 'The kind of cell decides.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Thyroid cancer' }]
  specialties: [Oncology, Endocrinology]
  systems: [Endocrine system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-thyroid/a]
    kind: [nci-thyroid/a, nci-thyroid/d, nci-thyroid/e]
    dif: [nci-thyroid/a, nci-thyroid/b]
    med: [nci-thyroid/d]
    ana: [nci-thyroid/e]
    loc: [nci-thyroid/a]
    up: [nci-thyroid/b, nci-thyroid/c]
    rai: [nci-thyroid/b]
    tki: [nci-thyroid/c]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Thyroid cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Thyroid cancer<br/>confirmed"] --> kind{"Kind?"}
  kind -->|papillary or follicular| dif{"Spread beyond<br/>the neck?"}
  dif -->|no| loc["Remove half or all; radioactive<br/>iodine in some"]
  dif -->|yes| up{"Takes up<br/>iodine?"}
  up -->|yes| rai["Remove all, radioactive iodine,<br/>low TSH"]
  up -->|no| tki["Lenvatinib or sorafenib,<br/>surgery, radiation"]
  kind -->|medullary| med["Remove all with nodes; targeted<br/>medicine if advanced"]
  kind -->|anaplastic| ana["Urgent: BRAF test, surgery,<br/>radiation, targeted medicine"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Before the diagnosis see [thyroid nodule](../thyroid-nodule/).
