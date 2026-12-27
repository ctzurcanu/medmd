---
title: 'Fabry disease'
license: cc-by-4.0
diagram:
  summary: 'A rare inherited disease that can be treated.'
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Fabry disease' }]
  specialties: [Medical genetics, Nephrology, Cardiology, Neurology]
  systems: [Whole body]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    org: [fabry-2022/who]
    sex: none
    men: [fabry-2022/men]
    women: [fabry-2022/women]
    pos: none
    no1: none
    all: [fabry-2022/fu, fabry-2022/fam]
    tr: [fabry-2022/ert]
    fu: [fabry-2022/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fabry disease' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:org', to: heart, type: shown-on-body }
  - { from: 'box:all', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Burning hands and feet since childhood, little sweat,<br/>small dark red spots"] --> org["Or: thick heart muscle, protein in urine,<br/>stroke when young, without a reason"]
  org --> sex{"Man or<br/>woman?"}
  sex -->|man| men["Enzyme test from<br/>a drop of blood"]
  sex -->|woman| women["Gene test"]
  men --> pos{"Confirmed<br/>by the gene?"}
  women --> pos
  pos -->|no| no1["Look for<br/>another cause"]
  pos -->|yes| all["Check heart, kidneys, brain,<br/>hearing; test the family"]
  all --> tr["Enzyme infusion every 2 weeks, or migalastat<br/>if the gene change allows it"]
  tr --> fu["Check every year; protect kidneys,<br/>heart and vessels"]
```

Point at a box to see the recommendation behind it.

First signs, the 2 weeks and the yearly checks are general knowledge.
