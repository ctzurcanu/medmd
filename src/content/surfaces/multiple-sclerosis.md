---
title: 'Multiple sclerosis: long-term treatment'
license: cc-by-nc-4.0
diagram:
  summary: 'Choosing, checking and changing.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Multiple sclerosis' }]
  specialties: [Neurology]
  systems: [Nervous system, Immune system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [mstcg-2021/wait]
    act: [mstcg-2021/cis, mstcg-2021/cho]
    mo: [mstcg-2021/cho]
    hi: [mstcg-2021/hi]
    mon: [mstcg-2021/mon]
    new: [mstcg-2021/ch]
    chg: [mstcg-2021/ch, mstcg-2021/reb]
    go: [mstcg-2021/mon]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Multiple sclerosis: long-term treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
  - { from: 'box:act', to: spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Multiple sclerosis or<br/>a first attack: MRI"] --> act{"How active?"}
  act -->|mild or moderate| mo["Milder medicine that<br/>changes the course"]
  act -->|highly active| hi["Strong medicine early,<br/>decided together"]
  mo --> mon["Visit every 3 months; MRI at<br/>3–6 and 12 months"]
  hi --> mon
  mon --> new{"New attacks<br/>or spots?"}
  new -->|yes| chg["Taken as planned? Change<br/>without a long gap"]
  new -->|no| go["Continue; MRI<br/>every year"]
```

Point at a box to see the recommendation behind it.

A gap after natalizumab or fingolimod-like medicines can bring strong activity back within 2 to 6 months.
