---
title: 'Shoulder pain'
license: cc-by-4.0
diagram:
  summary: 'Red flags, then three ways.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Shoulder pain' }, { name: 'Rotator cuff disease' }]
  specialties: [General practice, Orthopaedics]
  systems: [Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [alberta-shoulder-2021/xr]
    red: [alberta-shoulder-2021/red, alberta-shoulder-2021/arm]
    now: [alberta-shoulder-2021/red, alberta-shoulder-2021/arm]
    ty: [alberta-shoulder-2021/cuff, alberta-shoulder-2021/fro, alberta-shoulder-2021/ins]
    cu: [alberta-shoulder-2021/cuff, alberta-shoulder-2021/ex]
    fr: [alberta-shoulder-2021/fro]
    in1: [alberta-shoulder-2021/ins]
    surg: [alberta-shoulder-2021/ex]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Shoulder pain' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Shoulder pain:<br/>examine, X-ray"] --> red{"Dislocated, broken, infected, tumour,<br/>or arm cannot be lifted after a fall?"}
  red -->|yes| now["Hospital or<br/>surgeon now"]
  red -->|no| ty{"What fits best?"}
  ty -->|pain on lifting| cu["Rotator cuff: strength<br/>exercises"]
  ty -->|stiff in all<br/>directions| fr["Frozen shoulder or arthritis:<br/>pain relief, stretching"]
  ty -->|slips out| in1["Instability: exercises,<br/>specialist"]
  cu -->|no better| surg["Specialist"]
  fr -->|no better| surg
```

Point at a box to see the recommendation behind it.

Most people get better without surgery. What each path contains beyond exercise is general knowledge here.
