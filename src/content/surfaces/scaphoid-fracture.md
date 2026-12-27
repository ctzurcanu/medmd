---
title: 'Broken scaphoid bone in the wrist'
license: cc-by-nc-4.0
diagram:
  summary: 'Find it early, then plaster or screw.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Scaphoid fracture' }]
  specialties: [Orthopaedics, Emergency medicine]
  systems: [Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [scaphoid-2020/mri]
    x: [scaphoid-2020/mri]
    mr: [scaphoid-2020/mri]
    no: none
    part: [scaphoid-2020/ct]
    scr: [scaphoid-2020/fix, scaphoid-2020/prox]
    di: [scaphoid-2020/dis]
    mv: [scaphoid-2020/non, scaphoid-2020/mod, scaphoid-2020/fix]
    six: [scaphoid-2020/non]
    ten: [scaphoid-2020/mod]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Broken scaphoid bone in the wrist' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Fall on the hand, pain at<br/>the base of the thumb"] --> x{"Seen on<br/>X-ray?"}
  x -->|no| mr["Splint; MRI or CT<br/>in 3–5 days"]
  mr -->|no fracture| no["Sprain"]
  x -->|yes| part{"Which part?<br/>CT"}
  mr -->|fracture| part
  part -->|near end| scr["Screw"]
  part -->|far end| di["Plaster<br/>4–6 weeks"]
  part -->|middle| mv{"How far moved?"}
  mv -->|0.5 mm or less| six["Plaster 6 weeks"]
  mv -->|0.5–1.5 mm| ten["Plaster<br/>8–10 weeks"]
  mv -->|more| scr
```

Point at a box to see the recommendation behind it.

A missed fracture can fail to heal and damage the wrist.
