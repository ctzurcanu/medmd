---
title: 'Overactive bladder'
license: za-ndoh
diagram:
  summary: 'Training before tablets.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Overactive bladder' }, { name: 'Urinary incontinence' }]
  specialties: [Urology, General practice, Gynaecology]
  systems: [Urinary system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-kidney/v1]
    inf: [za-kidney/v1]
    tx: [za-kidney/v1]
    tr: [za-kidney/v1]
    ok: [za-kidney/v1]
    oxy: [za-kidney/v2]
    go: [za-kidney/v1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Overactive bladder' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:start', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sudden urge, day<br/>and night"] --> inf{"Infection in<br/>the urine?"}
  inf -->|yes| tx["Treat it"]
  inf -->|no| tr["Less caffeine and alcohol; pelvic floor<br/>training for 15–20 weeks"]
  tr --> ok{"Better?"}
  ok -->|no| oxy["Oxybutynin, started<br/>by a specialist"]
  ok -->|yes| go["Keep training"]
```

Point at a box to see the recommendation behind it.

Oxybutynin can cause confusion in older people.
