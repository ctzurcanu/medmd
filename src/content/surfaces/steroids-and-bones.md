---
title: 'Steroid tablets and your bones'
license: cc-by-4.0
diagram:
  summary: 'Preventing fractures from glucocorticoids.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Glucocorticoid-induced osteoporosis' }]
  specialties: [Rheumatology, General practice, Endocrinology]
  systems: [Musculoskeletal system]
  stages: [Prevention, Screening]
  patients: [Adults]
  boxes:
    start: [bbc-giop-2022/low]
    all: [bbc-giop-2022/life, bbc-giop-2022/lab]
    risk: [bbc-giop-2022/risk]
    age: [bbc-giop-2022/young]
    tx: [bbc-giop-2022/risk]
    fu: [bbc-giop-2022/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Steroid tablets and your bones' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
      - { id: hip, label: Hip bone, latin: 'os coxae', select: ['TA98BODY:A02.5.01.001'], view: front }
links:
  - { from: 'box:start', to: spine, type: shown-on-body }
  - { from: 'box:risk', to: hip, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Steroid tablets for 3 months<br/>or more: lowest dose"] --> all["Food, exercise, no smoking;<br/>calcium and vitamin D"]
  all --> risk{"High risk of fracture? Density,<br/>spine picture, age, dose"}
  risk -->|yes| tx["Bone medicine, usually<br/>a bisphosphonate"]
  risk -->|no| fu["Measure again after<br/>one year"]
  risk -->|under 40 or<br/>before menopause| age["Bone medicine only<br/>at high risk"]
  tx --> fu
```

Point at a box to see the recommendation behind it.

The limit of 3 months, calcium with vitamin D, and the choice of a bisphosphonate are general knowledge here. See [osteoporosis treatment](../osteoporosis-treatment/).
