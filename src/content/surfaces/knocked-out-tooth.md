---
title: 'Knocked-out tooth'
license: cc-by-4.0
diagram:
  summary: 'A second tooth back in its place within minutes can live.'
  topic: "Eyes, ears, nose and teeth"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Tooth avulsion' }]
  specialties: [Dentistry, Emergency medicine]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    baby: none
    leave: none
    can: none
    back: [cn-tooth-2024/dry]
    milk: [cn-tooth-2024/dry]
    dent: [cn-tooth-2024/dry, cn-tooth-2024/splint]
    grown: [cn-tooth-2024/root, cn-tooth-2024/imm]
    root: [cn-tooth-2024/root]
    watch: [cn-tooth-2024/imm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Knocked-out tooth' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: teeth, label: Teeth, latin: 'dentes', select: ['ZA:collection:Teeth'], view: front }
links:
  - { from: 'box:start', to: teeth, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Tooth out: hold it by the<br/>crown, not the root"] --> baby{"Milk<br/>tooth?"}
  baby -->|yes| leave["Do not put it back;<br/>see a dentist"]
  baby -->|no| can{"Clean, and person<br/>awake and calm?"}
  can -->|yes| back["Rinse for a few seconds, push it<br/>back now, bite on cloth"]
  can -->|no| milk["Keep it in milk,<br/>never dry"]
  back --> dent["Dentist within the hour:<br/>flexible splint, tetanus check"]
  milk --> dent
  dent --> grown{"Root fully<br/>grown?"}
  grown -->|yes| root["Root canal treatment<br/>within 2 weeks"]
  grown -->|no| watch["Watch closely; the<br/>nerve may live"]
```

Point at a box to see the recommendation behind it.

First aid, milk teeth, tetanus and the 2 weeks for the root canal are general knowledge. Knocked out for a moment, vomiting or a bad bite: hospital first.
