---
title: 'Stroke: the first hours'
license: za-ndoh
diagram:
  summary: 'Time since the start decides.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Stroke' }]
  specialties: [Neurology, Emergency medicine]
  systems: [Nervous system, Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    bl: [za-neuro/s2]
    sah: none
    t: [za-neuro/s1, za-neuro/s2]
    lys: [za-neuro/s1]
    asp: [za-neuro/s2]
    bp: [za-neuro/s3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Stroke: the first hours' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sudden weakness, speech or<br/>face trouble: brain scan"] --> bl{"Bleeding on<br/>the scan?"}
  bl -->|yes| sah["No aspirin;<br/>specialist"]
  bl -->|no| t{"Started under<br/>3 hours ago?"}
  t -->|yes| lys["Clot-dissolving medicine;<br/>no aspirin yet"]
  t -->|no| asp["Aspirin 300 mg"]
  lys --> bp["Leave blood pressure alone<br/>below 220/120"]
  asp --> bp
```

Point at a box to see the recommendation behind it.

Other guidelines allow clot-dissolving medicine up to 4.5 hours, and removal of the clot later still: see [stroke from basilar artery occlusion](../basilar-artery-stroke/). After alteplase stricter blood pressure limits apply.
