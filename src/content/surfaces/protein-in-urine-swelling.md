---
title: 'Swelling with protein in the urine'
license: za-ndoh
diagram:
  summary: 'Nephrotic or nephritic: both need a kidney specialist.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Nephrotic syndrome' }, { name: 'Glomerulonephritis' }]
  specialties: [Nephrology, Internal medicine]
  systems: [Urinary system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-kidney/n1, za-kidney/n2]
    bl: [za-kidney/n1, za-kidney/n2]
    neph: [za-kidney/n1]
    nit: [za-kidney/n2]
    ref: [za-kidney/n1, za-kidney/n2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Swelling with protein in the urine' }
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
  start["Swelling, protein<br/>in the urine"] --> bl{"Blood in urine, high blood pressure<br/>or falling eGFR?"}
  bl -->|no, heavy protein,<br/>low albumin| neph["Nephrotic: salt restriction,<br/>daily weight"]
  bl -->|yes| nit["Nephritic: furosemide, amlodipine,<br/>no anti-inflammatory drugs"]
  neph --> ref["Kidney specialist;<br/>often a biopsy"]
  nit --> ref
```

Point at a box to see the recommendation behind it.

Treatment depends on the biopsy, for example in [lupus nephritis](../lupus-nephritis/).
