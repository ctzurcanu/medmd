---
title: "Cervical imaging with reduced consciousness"
license: us-government-work
diagram:
  summary: "Choose imaging in an obtunded patient after concerning trauma and protect the neck until specialist assessment."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Cervical spine injury" }]
  specialties: [Emergency medicine, Radiology, Neurosurgery]
  systems: [Musculoskeletal system, Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [jts-spine-2020/p7-ct]
    imaging: [jts-spine-2020/p7-ct]
    ct: [jts-spine-2020/p7-ct]
    plain: [jts-spine-2020/p7-films]
    avoid: [jts-spine-2020/p7-movement]
    review: [jts-spine-2020/p8-definitive]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Cervical imaging with reduced consciousness" }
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
  start["Concerning blunt injury with<br/>reduced consciousness"] --> avoid["Avoid flexion and extension films<br/>when the examination is unreliable"]
  avoid --> imaging{"Can cervical CT<br/>be obtained?"}
  imaging -->|yes| ct["Thin-section CT with<br/>multiplanar reconstruction"]
  imaging -->|no| plain["Full cervical X-rays including<br/>lateral and odontoid views"]
  ct --> review["Maintain immobilisation pending<br/>definitive team review"]
  plain --> review
```

Point at a box to see its supporting recommendation.

A normal plain film does not provide automatic clearance. The definitive care team makes the decision about removing the collar.
