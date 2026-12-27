---
title: 'Melioidosis of the lungs: how long by vein?'
license: cc-by-4.0
diagram:
  summary: 'The scan and the blood culture set the weeks.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Melioidosis' }]
  specialties: [Infectious diseases, Pulmonology]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [darwin-2020/two]
    ext: [darwin-2020/w2, darwin-2020/w3, darwin-2020/w4]
    b1: [darwin-2020/w2, darwin-2020/w3]
    b2: [darwin-2020/w3, darwin-2020/w4]
    a: [darwin-2020/w2]
    b: [darwin-2020/w3]
    c: [darwin-2020/w4]
    tab: [darwin-2020/two]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Melioidosis of the lungs: how long by vein?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Melioidosis pneumonia:<br/>antibiotic by vein"] --> ext{"Only one lobe?"}
  ext -->|yes| b1{"Bacteria in<br/>the blood?"}
  ext -->|more, or both lungs| b2{"Bacteria in<br/>the blood?"}
  b1 -->|no| a["At least 2 weeks"]
  b1 -->|yes| b["At least 3 weeks"]
  b2 -->|no| b
  b2 -->|yes| c["At least 4 weeks"]
  a --> tab["Then tablets for months<br/>to clear the germ"]
  b --> tab
  c --> tab
```

Point at a box to see the recommendation behind it.

Swollen lymph nodes in the chest also call for 4 weeks. Infection of bone, brain or vessels needs longer. The length of the tablet phase was not in the part that was read.
