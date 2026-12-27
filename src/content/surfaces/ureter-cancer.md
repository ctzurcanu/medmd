---
title: 'Cancer of the renal pelvis and ureter'
license: nci-text
diagram:
  summary: 'Blood in the urine with a clean bladder.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Ureter cancer' }]
  specialties: [Oncology, Urology]
  systems: [Urinary system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-renal-pelvis/a]
    ct: [nci-renal-pelvis/b]
    spr: [nci-renal-pelvis/c, nci-renal-pelvis/d]
    low: [nci-renal-pelvis/c]
    seg: [nci-renal-pelvis/c]
    rem: [nci-renal-pelvis/c]
    far: [nci-renal-pelvis/d]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer of the renal pelvis and ureter' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: ureters, label: Ureters, latin: 'ureteres', select: ['TA98URETER:A08.2.01.001'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:start', to: ureters, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Blood in the urine and<br/>nothing in the bladder"] --> ct["CT, then ureteroscopy<br/>with biopsy"]
  ct --> spr{"Spread?"}
  spr -->|no| low{"Small, only in<br/>the lower ureter?"}
  low -->|yes| seg["Remove that part<br/>of the ureter"]
  low -->|no| rem["Remove kidney<br/>and ureter"]
  spr -->|yes| far["Chemotherapy, best<br/>in a trial"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. That only a part near the bladder can be removed is general knowledge.
