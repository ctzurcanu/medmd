---
title: "How much of the spine to image after injury"
license: us-government-work
diagram:
  summary: "Use the examination and any fracture already found to decide whether whole-spine imaging is needed."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Spinal injury" }]
  specialties: [Emergency medicine, Radiology]
  systems: [Musculoskeletal system, Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [jts-spine-2020/p5-neuro]
    neuro: [jts-spine-2020/p5-neuro]
    fracture: [jts-spine-2020/p8-extent]
    whole: [jts-spine-2020/p8-extent]
    selective: [jts-spine-2020/p8-extent]
    modality: [jts-spine-2020/p4-bone]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "How much of the spine to image after injury" }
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
  start["Suspected spinal injury"] --> neuro["Document and repeat the<br/>neurological examination"]
  neuro --> fracture{"Vertebral fracture<br/>already identified?"}
  fracture -->|yes| whole["Image the entire spine"]
  fracture -->|no| selective["Base coverage on mechanism,<br/>examination and mental status"]
  whole --> modality["Prefer CT for bony injury"]
  selective --> modality
```

Point at a box to see its supporting recommendation.

This decision concerns imaging coverage. Assessment of the spinal cord or blood vessels may require other studies.
