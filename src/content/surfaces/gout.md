---
title: 'Gout'
license: za-ndoh
diagram:
  summary: 'Treat the attack, then decide on allopurinol.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Gout' }]
  specialties: [Rheumatology, General practice]
  systems: [Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-msk/g2]
    ns: [za-msk/g1]
    ib: [za-msk/g1]
    pr: [za-msk/g1]
    low: [za-msk/g3]
    no: [za-msk/g3]
    al: [za-msk/g4]
    co: [za-msk/g5]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Gout' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: tibia, label: Shin bone, latin: 'tibia', select: ['TA98BODY:A02.5.06.001'], view: front }
links:
  - { from: 'box:start', to: tibia, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sudden painful swollen joint;<br/>test the fluid if unsure"] --> ns{"Anti-inflammatory<br/>drugs safe?"}
  ns -->|yes| ib["Ibuprofen with meals"]
  ns -->|no| pr["Prednisone 40 mg<br/>for 5 days"]
  ib --> low{"Over 2 attacks a year, tophi<br/>or urate stones?"}
  pr --> low
  low -->|no| no["Lifestyle; review"]
  low -->|yes| al["Allopurinol after the attack,<br/>slowly up to urate 0.35 mmol/l"]
  al --> co["Colchicine for<br/>the first 6 months"]
```

Point at a box to see the recommendation behind it.

A hot joint with fever can be [an infected joint](../hot-swollen-joint/). Other guidelines aim for urate under 0.36 mmol/l.
