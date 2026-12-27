---
title: 'Low blood sugar in adults'
license: za-ndoh
diagram:
  summary: 'Sugar now, then find out why.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hypoglycaemia' }]
  specialties: [Emergency medicine, Endocrinology, General practice]
  systems: [Endocrine system, Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-endo/h1]
    aw: none
    eat: none
    iv: [za-endo/h1]
    ok: [za-endo/h1]
    again: [za-endo/h1]
    sul: [za-endo/h2]
    obs: [za-endo/h2]
    cause: [za-endo/h2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Low blood sugar in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: pancreas, label: Pancreas, latin: 'pancreas', select: ['ZA:Pancreas'], view: front }
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: pancreas, type: shown-on-body }
  - { from: 'box:aw', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Drowsy, sweating or confused:<br/>test blood sugar"] --> aw{"Awake and able<br/>to swallow?"}
  aw -->|yes| eat["Sugar by mouth,<br/>then a meal"]
  aw -->|no| iv["Dextrose 50% 50 ml<br/>by vein"]
  iv --> ok{"Awake and sugar<br/>normal?"}
  ok -->|no| again["Repeat; then<br/>dextrose 10%"]
  ok -->|yes| sul{"Took a<br/>sulfonylurea?"}
  eat --> sul
  sul -->|yes| obs["Watch for at<br/>least 12 hours"]
  sul -->|no| cause["Change insulin, food<br/>or medicine"]
```

Point at a box to see the recommendation behind it.

Without access to a vein, glucagon is an option. That, and sugar by mouth, are general knowledge. For children see [low blood sugar in children](../hypoglycaemia-children/).
