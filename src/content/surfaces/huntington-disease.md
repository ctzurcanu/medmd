---
title: 'Huntington disease'
license: cc-by-4.0
diagram:
  summary: 'Movement, mood and food.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Huntington disease' }]
  specialties: [Neurology, Psychiatry]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    gen: none
    all: [ehdn-2019/physio, ehdn-2019/swal]
    move: [ehdn-2019/when]
    mood: [ehdn-2019/tetra, ehdn-2019/neuro]
    tet: [ehdn-2019/tetra]
    neu: [ehdn-2019/neuro]
    irr: [ehdn-2019/irr, ehdn-2019/agg]
    late: [ehdn-2019/peg]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Huntington disease' }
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
  start["Jerky movements, change of mood,<br/>or illness in the family"] --> gen["Genetic test, only after<br/>counselling"]
  gen --> all["Physiotherapy early; swallowing<br/>checked regularly"]
  all --> move{"Do the movements<br/>trouble the person?"}
  move -->|yes| mood{"Depressed or<br/>behaviour changed?"}
  mood -->|no| tet["Tetrabenazine"]
  mood -->|yes| neu["Second-generation<br/>neuroleptic"]
  move -->|no| irr["Irritable: calm plan, then SSRI;<br/>aggressive: neuroleptic"]
  tet --> irr
  neu --> irr
  irr --> late["Losing weight: high-calorie food;<br/>talk early about a feeding tube"]
```

Point at a box to see the recommendation behind it.

Ask about thoughts of suicide at every visit. That, the genetic test and high-calorie food are general knowledge.
