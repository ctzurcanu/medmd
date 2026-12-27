---
title: 'Skin cancer that is not melanoma'
license: nci-text
diagram:
  summary: 'What the biopsy shows decides.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Basal cell carcinoma' }, { name: 'Squamous cell carcinoma of the skin' }]
  specialties: [Oncology, Dermatology]
  systems: [Skin]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-skin/a]
    kind: [nci-skin/a]
    ak: [nci-skin/g]
    b: [nci-skin/b, nci-skin/c]
    s: [nci-skin/d, nci-skin/e]
    bl: [nci-skin/b]
    bs: [nci-skin/c]
    sl: [nci-skin/d]
    ss: [nci-skin/e]
    rec: [nci-skin/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Skin cancer that is not melanoma' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["New or changing<br/>growth: biopsy"] --> kind{"Result?"}
  kind -->|actinic keratosis| ak["Cream, freezing<br/>or light treatment"]
  kind -->|basal cell| b{"Treatable<br/>in place?"}
  kind -->|squamous cell| s{"Treatable<br/>in place?"}
  b -->|yes| bl["Excision or Mohs surgery;<br/>also cream or freezing"]
  b -->|no| bs["Vismodegib or<br/>sonidegib"]
  s -->|yes| sl["Excision, Mohs surgery<br/>or radiation"]
  s -->|no| ss["Immunotherapy"]
  bl --> rec["Back again: excision<br/>or Mohs surgery"]
  sl --> rec
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. If the biopsy shows melanoma see [melanoma](../melanoma/).
