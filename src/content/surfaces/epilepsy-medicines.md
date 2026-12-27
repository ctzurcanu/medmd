---
title: 'Epilepsy: the first medicine'
license: za-ndoh
diagram:
  summary: 'By type of seizure and chance of pregnancy.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Epilepsy' }]
  specialties: [Neurology, General practice]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-neuro/d5]
    ty: [za-neuro/d1, za-neuro/d3, za-neuro/d4]
    foc: [za-neuro/d1]
    foc2: [za-neuro/d2]
    gen: [za-neuro/d3]
    abs: [za-neuro/d4]
    v: [za-neuro/d4]
    l: [za-neuro/d4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Epilepsy: the first medicine' }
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
  start["Epilepsy confirmed:<br/>start low, go slow"] --> ty{"Type of seizure?"}
  ty -->|focal| foc["Lamotrigine"]
  foc -->|not enough| foc2["Levetiracetam, or carbamazepine<br/>if no pregnancy possible"]
  ty -->|generalised| gen["Lamotrigine, or levetiracetam<br/>at high risk"]
  ty -->|absence or jerks| abs{"Could become<br/>pregnant?"}
  abs -->|no| v["Valproate"]
  abs -->|yes| l["Lamotrigine"]
```

Point at a box to see the recommendation behind it.

Valproate can harm an unborn child. Lamotrigine needs weeks to reach its dose, because a fast start can cause a dangerous rash.
