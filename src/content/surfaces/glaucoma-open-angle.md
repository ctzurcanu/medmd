---
title: 'Open-angle glaucoma'
license: za-ndoh
diagram:
  summary: 'Drops, one step at a time.'
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Glaucoma' }]
  specialties: [Ophthalmology]
  systems: [Sense organs]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-eye/gl]
    a: [za-eye/g1]
    c1: [za-eye/g1]
    b: [za-eye/g2]
    c2: [za-eye/g2]
    c: [za-eye/g3]
    go: [za-eye/gl]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Open-angle glaucoma' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Raised eye pressure with<br/>nerve damage: eye specialist"] --> a["Timolol or betaxolol<br/>drops"]
  a --> c1{"Pressure low<br/>enough?"}
  c1 -->|yes| go["Regular checks<br/>for life"]
  c1 -->|no| b["Latanoprost, or bimatoprost<br/>with timolol"]
  b --> c2{"Pressure low<br/>enough?"}
  c2 -->|yes| go
  c2 -->|no| c["Brimonidine; then specialist<br/>options"]
```

Point at a box to see the recommendation behind it.

Timolol drops are not for people with asthma or a slow heartbeat; that is general knowledge. Many other guidelines start with latanoprost.
