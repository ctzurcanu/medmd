---
title: 'Leaking urine on coughing or effort'
license: za-ndoh
diagram:
  summary: 'Exercises first, then referral.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Stress urinary incontinence' }]
  specialties: [Gynaecology, General practice]
  systems: [Urinary system, Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Women]
  boxes:
    start: [za-gyn/ui1]
    fnd: [za-gyn/ui1]
    t: [za-gyn/ui1]
    pel: [za-gyn/ui3]
    ex: [za-gyn/ui2]
    bet: [za-gyn/ui3]
    go: [za-gyn/ui2]
    ref: [za-gyn/ui3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Leaking urine on coughing or effort' }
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
  start["Leaks on coughing, laughing<br/>or effort: examine, urine test"] --> fnd{"Finding?"}
  fnd -->|infection or diabetes| t["Treat it"]
  fnd -->|mass or prolapse| pel["Refer now"]
  fnd -->|none| ex["Pelvic floor exercises, weight,<br/>less caffeine, no smoking"]
  t --> ex
  ex --> bet{"Better after<br/>3–6 months?"}
  bet -->|yes| go["Go on"]
  bet -->|no| ref["Refer for<br/>bladder tests"]
```

Point at a box to see the recommendation behind it.

Medicines do not help this kind. For sudden urges see [overactive bladder](../overactive-bladder/).
