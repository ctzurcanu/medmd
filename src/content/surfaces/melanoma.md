---
title: 'Melanoma'
license: nci-text
diagram:
  summary: 'From the biopsy to treatment by stage.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Melanoma' }]
  specialties: [Oncology, Dermatology]
  systems: [Skin]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-melanoma/a]
    st: [nci-melanoma/a]
    z: [nci-melanoma/b]
    i: [nci-melanoma/c]
    ii: [nci-melanoma/d]
    iii: [nci-melanoma/e]
    res: [nci-melanoma/e, nci-melanoma/f]
    braf: [nci-melanoma/g]
    tar: [nci-melanoma/f, nci-melanoma/g]
    imm: [nci-melanoma/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Melanoma' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Suspicious mole: remove<br/>and examine"] --> st{"How deep, and<br/>has it spread?"}
  st -->|only outer skin| z["Remove with a<br/>small margin"]
  st -->|up to 2 mm| i["Wider removal, perhaps<br/>sentinel node"]
  st -->|thicker| ii["Wider removal, sentinel node;<br/>pembrolizumab if high risk"]
  st -->|nodes or beyond| res{"Can it all<br/>be removed?"}
  res -->|yes| iii["Pembrolizumab, surgery, then<br/>immuno- or targeted therapy"]
  res -->|no| braf{"BRAF change?"}
  braf -->|yes| tar["Immunotherapy, or BRAF<br/>with MEK inhibitor"]
  braf -->|no| imm["Immunotherapy"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Ulceration of the tumour raises the stage.
