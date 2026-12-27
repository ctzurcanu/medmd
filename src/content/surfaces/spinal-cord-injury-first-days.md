---
title: 'Spinal cord injury: the first days'
license: cc-by-4.0
diagram:
  summary: 'Keep the blood pressure up for the cord.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Spinal cord injury' }]
  specialties: [Emergency medicine, Intensive care, Orthopaedics]
  systems: [Nervous system, Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    dec: none
    map: [ao-sci-2024/map]
    fl: [ao-sci-2024/map]
    ok: [ao-sci-2024/map]
    dur: [ao-sci-2024/dur]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Spinal cord injury: the first days' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
links:
  - { from: 'box:start', to: spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Spinal cord injury: keep the<br/>spine still, scan"] --> dec["Early decision about<br/>surgery"]
  dec --> map{"Mean pressure at<br/>least 75–80 mmHg?"}
  map -->|no| fl["Fluid and medicine<br/>to raise it"]
  map -->|yes| ok["Do not push it<br/>above 90–95"]
  fl --> dur["Keep for 3–7 days"]
  ok --> dur
```

Point at a box to see the recommendation behind it.

The proof behind the pressure target is weak. The first two boxes are general knowledge, not taken from the part that was read.
