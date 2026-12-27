---
title: 'Scorpion sting'
license: za-ndoh
diagram:
  summary: 'Pain relief for most, antivenom for few.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Scorpion sting' }]
  specialties: [Emergency medicine, Toxicology]
  systems: [Nervous system, Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-poison/sc1]
    sys: [za-poison/sc2]
    av: [za-poison/sc2]
    w: [za-poison/sc1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Scorpion sting' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Scorpion sting: ice,<br/>local anaesthetic"] --> sys{"Cramps, twitching, trouble with<br/>breathing or swallowing?"}
  sys -->|yes| av["Antivenom by vein,<br/>in hospital"]
  sys -->|no| w["Watch for 12 hours after<br/>a dangerous kind"]
  w -->|signs appear| sys
```

Point at a box to see the recommendation behind it.

The dangerous scorpions of southern Africa have a thick tail and thin pincers.
