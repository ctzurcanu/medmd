---
title: 'Parkinson: nights, bladder and pain'
license: cc-by-4.0
diagram:
  summary: 'Troubles that are not about movement.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Parkinson disease' }]
  specialties: [Neurology]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults, Older people]
  boxes:
    start: none
    opt: [dgn-pd-nonmotor-2024/pain]
    what: none
    rbd: [dgn-pd-nonmotor-2024/rbd]
    ins: [dgn-pd-nonmotor-2024/ins]
    blad: [dgn-pd-nonmotor-2024/blad]
    res: none
    pain: [dgn-pd-nonmotor-2024/pain]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Parkinson: nights, bladder and pain' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
  - { from: 'box:blad', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Parkinson with troubles<br/>that are not movement"] --> opt["First check: does it come when<br/>the Parkinson medicine wears off?"]
  opt --> what{"What<br/>remains?"}
  what -->|hits and shouts in dreams| rbd["Safe bed; melatonin<br/>or clonazepam"]
  what -->|lies awake| ins["Sleep habits; low dose<br/>of a sleep medicine"]
  what -->|must run to the toilet| blad["Exclude infection; then<br/>solifenacin or trospium"]
  blad --> res["Measure what stays<br/>in the bladder"]
  what -->|pain| pain["Physiotherapy; painkillers<br/>in steps"]
```

Point at a box to see the recommendation behind it.

Clonazepam raises the risk of falls. Checking for infection and what stays in the bladder are general knowledge. Also ask about sex: sildenafil can help.
