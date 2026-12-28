---
title: 'Cancer of the urethra'
license: nci-text
diagram:
  summary: 'Rare, spreads quickly to the groin.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Urethral neoplasms' }]
  specialties: [Oncology, Urology]
  systems: [Urinary system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-urethra/a]
    test: [nci-urethra/b]
    spr: [nci-urethra/c, nci-urethra/d, nci-urethra/e]
    sur: [nci-urethra/c]
    deep: [nci-urethra/d]
    far: [nci-urethra/e]
    blad: [nci-urethra/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer of the urethra' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:blad', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Blood, weak stream or a lump<br/>along the urethra"] --> test["Urine test, look inside,<br/>biopsy, MRI"]
  test --> spr{"Where?"}
  spr -->|"near the opening, not deep"| sur["Remove through the urethra, laser,<br/>local surgery or radiation"]
  spr -->|"near the bladder, deep"| deep["Radiation and chemotherapy,<br/>then larger surgery"]
  spr -->|distant places| far["Chemotherapy"]
  test --> blad["With bladder cancer: remove<br/>both, or watch closely"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
