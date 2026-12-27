---
title: 'Motor neuron disease (ALS)'
license: cc-by-4.0
diagram:
  summary: 'What helps, and when to begin it.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Amyotrophic lateral sclerosis' }]
  specialties: [Neurology, Palliative care]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    dx: none
    ril: [dgn-als-2023/ril, dgn-als-2023/gen]
    team: [dgn-als-2023/talk, dgn-als-2023/cramp]
    br: [dgn-als-2023/niv]
    niv: [dgn-als-2023/niv, dgn-als-2023/cough]
    eat: [dgn-als-2023/food]
    peg: [dgn-als-2023/food]
    go: [dgn-als-2023/talk]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Motor neuron disease (ALS)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: spine, type: shown-on-body }
  - { from: 'box:br', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Weakness that grows, twitching<br/>muscles, slurred speech"] --> dx["Neurologist: EMG and tests<br/>to exclude other causes"]
  dx --> ril["Riluzole 50 mg twice a day;<br/>offer genetic test"]
  ril --> team["Team every 3 months: movement, speech,<br/>cramps, mood, wishes"]
  team --> br{"Morning headache, poor<br/>sleep, breathless lying?"}
  br -->|yes| niv["Breathing mask at night;<br/>help for coughing"]
  br -->|no| eat{"Losing weight<br/>or choking?"}
  niv --> eat
  eat -->|yes| peg["High-calorie food;<br/>stomach tube in time"]
  eat -->|no| go["Go on; write<br/>down wishes"]
```

Point at a box to see the recommendation behind it.

The first two boxes, every 3 months, and the signs of weak breathing are general knowledge.
