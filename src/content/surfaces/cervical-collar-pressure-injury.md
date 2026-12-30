---
title: "Preventing pressure injury from a cervical collar"
license: us-government-work
diagram:
  summary: "Identify when a rigid extrication collar needs replacement if cervical clearance is delayed."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Cervical spine injury" }, { name: "Pressure injury" }]
  specialties: [Emergency medicine, Orthopaedics, Neurosurgery]
  systems: [Musculoskeletal system, Skin]
  stages: [Prevention, Follow-up]
  patients: [Adults]
  boxes:
    start: [jts-spine-2020/p7-timing]
    cleared: [jts-spine-2020/p7-timing]
    remove: [jts-spine-2020/p7-timing]
    long: [jts-spine-2020/p7-padding]
    padded: [jts-spine-2020/p7-padding]
    document: [jts-spine-2020/p8-record]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Preventing pressure injury from a cervical collar" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, select: ['TA98BODY:A02.2.00.001'], view: back }
links:
  - { from: 'box:start', to: spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Rigid extrication collar in place<br/>Aim for clearance within 24 hours"] --> cleared{"Cervical spine cleared<br/>by a qualified clinician?"}
  cleared -->|yes| remove["Remove the collar"]
  cleared -->|no| long{"Immobilisation needed<br/>beyond 24 hours?"}
  long -->|yes| padded["Change to a padded collar<br/>for prolonged use"]
  long -->|no| document["Document examination, imaging<br/>and clearance status"]
  padded --> document
  remove --> document
```

Point at a box to see its supporting recommendation.

Elapsed time alone is never clearance. See [reliability of the cervical examination](../cervical-injury-exam-reliability/) for the initial assessment.
