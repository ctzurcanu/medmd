---
title: 'Enlarged prostate'
license: za-ndoh
diagram:
  summary: 'From weak stream to treatment.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Benign prostatic hyperplasia' }]
  specialties: [Urology, General practice]
  systems: [Urinary system, Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Men]
  boxes:
    start: [za-kidney/b1]
    ret: [za-kidney/b2]
    cat: [za-kidney/b2]
    sus: none
    psa: none
    dox: [za-kidney/b3]
    uro: [za-kidney/b4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Enlarged prostate' }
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
  start["Weak stream, often up at night:<br/>examine prostate and bladder"] --> ret{"Cannot pass<br/>urine?"}
  ret -->|yes| cat["Catheter; stop medicines<br/>that block"]
  ret -->|no| sus{"Hard, uneven prostate<br/>or blood?"}
  sus -->|yes| psa["Look for cancer"]
  sus -->|no| dox["Doxazosin, slowly<br/>from 1 to 4 mg"]
  cat --> uro["Urologist"]
  dox --> uro
```

Point at a box to see the recommendation behind it.

Doxazosin can cause dizziness on standing up.
