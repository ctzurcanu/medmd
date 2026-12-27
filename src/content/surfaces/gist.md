---
title: 'Gastrointestinal stromal tumour'
license: cc-by-nc-4.0
diagram:
  summary: 'Operation, gene test and imatinib.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Gastrointestinal stromal tumour' }]
  specialties: [Oncology, Surgery]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [geis-gist-2023/bx]
    re: [geis-gist-2023/sur, geis-gist-2023/neo]
    neo: [geis-gist-2023/neo]
    op: [geis-gist-2023/sur]
    gene: [geis-gist-2023/mut, geis-gist-2023/not]
    no: [geis-gist-2023/not]
    risk: [geis-gist-2023/adj]
    im: [geis-gist-2023/adj]
    fu: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Gastrointestinal stromal tumour' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:start', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Tumour in the wall of stomach<br/>or bowel; not spread"] --> re{"Can be removed<br/>easily?"}
  re -->|no| neo["Biopsy, gene test,<br/>imatinib first"]
  re -->|yes| op["Operation"]
  neo --> op
  op --> gene{"Gene that answers<br/>to imatinib?"}
  gene -->|no| no["No imatinib"]
  gene -->|yes| risk{"High risk<br/>of return?"}
  risk -->|yes| im["Imatinib for<br/>3 years"]
  risk -->|no| fu["Check-ups"]
```

Point at a box to see the recommendation behind it.

The risk comes from size, cell division, place and rupture of the tumour.
