---
title: 'Diving accident'
license: cc-by-4.0
diagram:
  summary: 'Oxygen first, then the pressure chamber.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Decompression sickness' }]
  specialties: [Emergency medicine]
  systems: [Nervous system, Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [gtuem-dive-2023/think]
    cpr: none
    life: none
    o2: [gtuem-dive-2023/o2, gtuem-dive-2023/lie, gtuem-dive-2023/fluid, gtuem-dive-2023/call]
    neuro: [gtuem-dive-2023/neuro]
    mild: [gtuem-dive-2023/thirty]
    gone: [gtuem-dive-2023/thirty]
    watch: none
    hbo: [gtuem-dive-2023/hbo]
    fu: [gtuem-dive-2023/hbo]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Diving accident' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
  - { from: 'box:neuro', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Unwell within 24 hours<br/>after a dive"] --> cpr{"Not breathing<br/>normally?"}
  cpr -->|yes| life["Resuscitate,<br/>with breaths"]
  cpr -->|no| o2["Lie flat, 100% oxygen, drink;<br/>call the diving hotline"]
  o2 --> neuro{"Weak, numb, dizzy, confused,<br/>trouble seeing or breathing?"}
  neuro -->|yes| hbo["Pressure chamber as fast<br/>as possible, on oxygen"]
  neuro -->|no| mild["Only itching or<br/>great tiredness"]
  mild --> gone{"Gone after 30 minutes<br/>of oxygen?"}
  gone -->|no| hbo
  gone -->|yes| watch["Watch 24 hours;<br/>no flying"]
  hbo --> fu["Watch 24 hours; more<br/>sessions if needed"]
```

Point at a box to see the recommendation behind it.

Do not put the person back under water. That, no flying and resuscitation with breaths are general knowledge. Transport by air low, or with cabin pressure as on the ground.
