---
title: "Can the cervical spine examination guide clearance?"
license: us-government-work
diagram:
  summary: "Recognise neurological deficits and determine whether a trauma patient can reliably report neck symptoms."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Cervical spine injury" }]
  specialties: [Emergency medicine, Orthopaedics, Neurosurgery]
  systems: [Musculoskeletal system, Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [jts-spine-2020/p7-deficit]
    deficit: [jts-spine-2020/p7-deficit]
    urgent: [jts-spine-2020/p7-deficit]
    reliable: [jts-spine-2020/p7-reliable]
    uncertain: [jts-spine-2020/p7-reliable]
    routine: [jts-spine-2020/p7-reliable]
    record: [jts-spine-2020/p4-clearance]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Can the cervical spine examination guide clearance?" }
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
  start["Suspected cervical injury with<br/>a collar in place"] --> deficit{"Neurological deficit?"}
  deficit -->|yes| urgent["Keep the collar on<br/>Urgent spine consultation and imaging"]
  deficit -->|no| reliable{"Alert, communicating<br/>and free of distracting injury?"}
  reliable -->|yes| routine["Use the clearance pathway<br/>for a reliable examination"]
  reliable -->|no or uncertain| uncertain["Use the pathway for an<br/>unreliable examination"]
  routine --> record["Document clearance status"]
  uncertain --> record
  urgent --> record
```

Point at a box to see its supporting recommendation.

Another injury can mask neck pain. This assessment determines which clearance pathway to use. A reliable examination alone does not authorise collar removal.
