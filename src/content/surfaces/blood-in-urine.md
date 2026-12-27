---
title: 'Blood in the urine'
license: za-ndoh
diagram:
  summary: 'Infection, stone, kidney or cancer.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Haematuria' }]
  specialties: [Urology, Nephrology, General practice]
  systems: [Urinary system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [za-kidney/h1]
    inf: [za-kidney/h2]
    tx: [za-kidney/h2]
    pain: [za-kidney/h2]
    st: [za-kidney/h2]
    cell: [za-kidney/h1]
    neph: [za-kidney/h1]
    can: [za-kidney/h3, za-kidney/h4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Blood in the urine' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:start', to: bladder, type: shown-on-body }
  - { from: 'box:cell', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Blood in the urine:<br/>microscopy"] --> inf{"Burning, white cells<br/>or nitrite?"}
  inf -->|yes| tx["Treat the infection,<br/>test again"]
  inf -->|no| pain{"Colic?"}
  pain -->|yes| st["Look for a stone"]
  pain -->|no| cell{"Misshapen red cells<br/>or protein?"}
  cell -->|yes| neph["Kidney specialist"]
  cell -->|no| can["Look for cancer; tuberculosis and<br/>schistosomiasis where common"]
```

Point at a box to see the recommendation behind it.

See [stones and colic](../renal-colic/).
