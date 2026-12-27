---
title: 'Infection of the prostate'
license: za-ndoh
diagram:
  summary: 'Fever with pain between the legs.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Prostatitis' }]
  specialties: [Urology, General practice]
  systems: [Urinary system, Reproductive system]
  stages: [Treatment]
  patients: [Men]
  boxes:
    start: none
    ure: [za-kidney/p1]
    sti: [za-kidney/p1]
    cip: [za-kidney/p2]
    b: [za-kidney/p2]
    long: [za-kidney/p2, za-kidney/p3]
    done: [za-kidney/p2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Infection of the prostate' }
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
  start["Fever, pain in the pelvis,<br/>tender prostate"] --> ure{"Discharge from<br/>the penis?"}
  ure -->|yes| sti["Ceftriaxone and<br/>azithromycin once"]
  ure -->|no| cip["Ciprofloxacin<br/>for 14 days"]
  cip --> b{"Better?"}
  b -->|yes| done["Finish the course"]
  b -->|no, or returns| long["28 days, and<br/>a urologist"]
```

Point at a box to see the recommendation behind it.

When urine is blocked a urologist is needed at once.
