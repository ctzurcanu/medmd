---
title: 'Lupus nephritis'
license: cc-by-nc-4.0
diagram:
  summary: 'Urine checks, biopsy and first treatment.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Lupus nephritis' }]
  specialties: [Rheumatology, Nephrology]
  systems: [Urinary system, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [bsr-sle-2026/uri]
    abn: none
    no: [bsr-sle-2026/uri]
    bx: [bsr-sle-2026/bx, bsr-sle-2026/joint]
    gc: [bsr-sle-2026/ivmp]
    imm: [bsr-sle-2026/joint]
    fu: [bsr-sle-2026/uri]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Lupus nephritis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:start', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Lupus: urine and blood<br/>pressure at every visit"] --> abn{"Protein, blood or<br/>falling function?"}
  abn -->|no| no["Keep checking"]
  abn -->|yes| bx["Timely kidney biopsy; joint<br/>rheumatology and kidney care"]
  bx -->|active nephritis| gc["Methylprednisolone by vein for<br/>1 to 3 days, then a<br/>planned taper"]
  gc --> imm["With immunosuppression chosen<br/>by the joint team"]
  imm --> fu["Follow urine protein, kidney<br/>function and blood pressure"]
```

Point at a box to see the recommendation behind it.

The guideline refers to KDIGO and EULAR for the details of the medicines.
