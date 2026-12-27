---
title: 'Painful periods'
license: za-ndoh
diagram:
  summary: 'Simple pain relief, and when to look further.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Dysmenorrhoea' }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Women]
  boxes:
    start: [za-gyn/dy1]
    cau: [za-gyn/dy3]
    tre: [za-gyn/dy3]
    horm: [za-gyn/dy2]
    bet: [za-gyn/dy3]
    go: [za-gyn/dy1]
    ref: [za-gyn/dy3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Painful periods' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Painful periods: ibuprofen<br/>or paracetamol"] --> cau{"Signs of<br/>another cause?"}
  cau -->|endometriosis| horm["Add the pill or a<br/>progestogen injection"]
  cau -->|other| tre["Find and treat<br/>the cause"]
  cau -->|none| bet{"Better?"}
  horm --> bet
  bet -->|yes| go["Go on"]
  bet -->|no| ref["Refer"]
```

Point at a box to see the recommendation behind it.

The effect of hormones is judged after 3 months. See also [endometriosis](../endometriosis/).
