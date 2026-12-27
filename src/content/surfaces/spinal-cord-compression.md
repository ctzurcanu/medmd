---
title: 'Cancer pressing on the spinal cord'
license: za-ndoh
diagram:
  summary: 'Steroid at once and urgent transfer.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Spinal cord compression' }]
  specialties: [Oncology, Emergency medicine, Neurosurgery]
  systems: [Nervous system, Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-onc/c1]
    sg: [za-onc/c1]
    dex: [za-onc/c2]
    im: [za-onc/c3]
    now: [za-onc/c3]
    refu: [za-onc/c3]
    w: [za-onc/c1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer pressing on the spinal cord' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
links:
  - { from: 'box:start', to: spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cancer with new back pain,<br/>worse lying down"] --> sg{"Weak legs, numbness<br/>or incontinence?"}
  sg -->|yes| dex["Dexamethasone by<br/>vein at once"]
  sg -->|no| im["Image of the spine<br/>without delay"]
  im --> now{"Pressure on<br/>the cord?"}
  now -->|yes| dex
  dex --> refu["Urgent transfer: cancer unit<br/>or neurosurgery"]
  now -->|no| w["Treat the pain,<br/>watch for change"]
```

Point at a box to see the recommendation behind it.

Common in cancer of the breast, lung and prostate, and in myeloma. Weak legs and incontinence come late, so do not wait for them.
