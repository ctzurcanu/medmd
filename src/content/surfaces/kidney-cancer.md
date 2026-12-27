---
title: 'Kidney cancer'
license: nci-text
diagram:
  summary: 'Surgery by size, medicines when it has spread.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Kidney cancer' }]
  specialties: [Oncology, Urology]
  systems: [Urinary system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-kidney/a]
    spr: [nci-kidney/e]
    iv: [nci-kidney/e]
    op: [nci-kidney/b, nci-kidney/f]
    part: [nci-kidney/b]
    abl: [nci-kidney/b]
    size: [nci-kidney/b, nci-kidney/c, nci-kidney/d]
    big: [nci-kidney/c, nci-kidney/d]
    adj: [nci-kidney/c, nci-kidney/d]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Kidney cancer' }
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
  start["Mass in the kidney:<br/>CT or MRI"] --> spr{"Spread to other<br/>organs?"}
  spr -->|yes| iv["Two medicines together;<br/>surgery in some"]
  spr -->|no| op{"Surgery<br/>possible?"}
  op -->|no| abl["Freezing, heat or<br/>precise radiation"]
  op -->|yes| size{"Up to 7 cm and only<br/>in the kidney?"}
  size -->|yes| part["Remove part of the<br/>kidney if possible"]
  size -->|no| big["Remove the<br/>kidney"]
  big --> adj["High risk: pembrolizumab<br/>afterwards"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
