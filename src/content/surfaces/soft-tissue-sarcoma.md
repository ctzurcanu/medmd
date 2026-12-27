---
title: 'Soft tissue sarcoma'
license: nci-text
diagram:
  summary: 'Biopsy before any surgery.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Soft tissue sarcoma' }]
  specialties: [Oncology, Surgery]
  systems: [Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-sarcoma/a]
    spr: [nci-sarcoma/d]
    iv: [nci-sarcoma/d]
    rem: [nci-sarcoma/e]
    hd: [nci-sarcoma/e]
    gr: [nci-sarcoma/b, nci-sarcoma/c]
    low: [nci-sarcoma/b]
    hi: [nci-sarcoma/c]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Soft tissue sarcoma' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Sarcoma suspected:<br/>core needle biopsy"] --> spr{"Spread to<br/>the lungs?"}
  spr -->|yes| iv["Chemotherapy or targeted medicine;<br/>surgery on the lungs in some"]
  spr -->|no| rem{"Can be<br/>removed?"}
  rem -->|no| hd["High-dose<br/>radiation"]
  rem -->|yes| gr{"Grade?"}
  gr -->|low| low["Wide removal"]
  gr -->|middle or high| hi["Limb-sparing surgery with radiation,<br/>chemotherapy in some"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Which lumps to suspect: see [soft tissue lump](../soft-tissue-lump/).
