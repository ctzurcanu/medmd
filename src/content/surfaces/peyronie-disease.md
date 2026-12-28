---
title: 'Curved penis (Peyronie disease)'
license: cc-by-nc-4.0
diagram:
  summary: 'First pain, then a stable curve.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Penile induration' }]
  specialties: [Urology]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Men]
  boxes:
    start: none
    phase: [kssma-peyronie-2024/stab]
    act: [kssma-peyronie-2024/pain, kssma-peyronie-2024/not]
    sex: [kssma-peyronie-2024/who]
    no1: none
    erec: none
    curve: [kssma-peyronie-2024/coll]
    sut: [kssma-peyronie-2024/stab, kssma-peyronie-2024/real]
    pros: [kssma-peyronie-2024/real]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Curved penis (Peyronie disease)' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Hard spot in the penis,<br/>a curve when erect"] --> phase{"Pain, or the curve<br/>still changing?"}
  phase -->|yes| act["Pain relief, perhaps stretching;<br/>wait until it is stable"]
  act --> sex{"Stable: is sex<br/>possible?"}
  phase -->|no| sex
  sex -->|yes| no1["No treatment<br/>needed"]
  sex -->|no| erec{"Erection good,<br/>also with tablets?"}
  erec -->|yes| curve["Collagenase<br/>injections"]
  curve -->|not enough| sut["Surgery to<br/>straighten"]
  erec -->|no| pros["Implant with<br/>straightening"]
```

Point at a box to see the recommendation behind it.

Stretching and the choice between straightening and implant are general knowledge.
