---
title: 'Clot in the heart after a heart attack'
license: cc-by-4.0
diagram:
  summary: 'Left ventricular thrombus.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Thrombosis of left ventricle' }]
  specialties: [Cardiology]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    clot: none
    risk: [siset-lvt-2026/prev]
    prev: [siset-lvt-2026/prev]
    usual: [siset-lvt-2026/ap]
    war: [siset-lvt-2026/war]
    can: [siset-lvt-2026/doac]
    doac: [siset-lvt-2026/doac]
    again: [siset-lvt-2026/dur]
    stop: [siset-lvt-2026/dur, siset-lvt-2026/ap]
    long: [siset-lvt-2026/dur]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Clot in the heart after a heart attack' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Large infarct of the front wall:<br/>ultrasound of the heart"] --> clot{"Clot in the<br/>left chamber?"}
  clot -->|no| risk{"Very weak wall<br/>movement?"}
  risk -->|yes| prev["Perhaps low-dose rivaroxaban;<br/>ultrasound again"]
  risk -->|no| usual["Usual two<br/>antiplatelets"]
  clot -->|yes| can{"Can warfarin be<br/>checked well?"}
  can -->|yes| war["Heparin, then warfarin<br/>with INR 2–3"]
  can -->|no| doac["Direct oral<br/>anticoagulant"]
  war --> again{"Clot gone after<br/>3–6 months?"}
  doac --> again
  again -->|yes| stop["Stop; antiplatelets<br/>as after an infarct"]
  again -->|no| long["Go on and<br/>look again"]
```

Point at a box to see the recommendation behind it.

Who has the highest risk is general knowledge. Anticoagulant together with antiplatelets raises bleeding: keep the overlap short.
