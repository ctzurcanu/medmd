---
title: 'Moving early in intensive care'
license: cc-by-4.0
diagram:
  summary: 'When it is safe, and the steps.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Critical illness' }]
  specialties: [Intensive care, Rehabilitation]
  systems: [Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [amib-mobil-2019/do]
    not: [amib-mobil-2019/no]
    bed: none
    safe: [amib-mobil-2019/safe]
    coop: none
    act: [amib-mobil-2019/step]
    pas: none
    bad: [amib-mobil-2019/stop]
    rest: [amib-mobil-2019/stop]
    next: [amib-mobil-2019/step]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Moving early in intensive care' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Every day: can this<br/>patient move?"] --> not{"Unstable fracture, open belly, recent<br/>heart attack, brain pressure?"}
  not -->|yes| bed["Positioning only;<br/>ask again tomorrow"]
  not -->|no| safe{"Pressure 90–170, saturation<br/>over 90%, oxygen up to 60%?"}
  safe -->|no| bed
  safe -->|yes| coop{"Awake and<br/>helping?"}
  coop -->|no| pas["Move the joints<br/>in bed"]
  coop -->|yes| act["Sit, stand, walk,<br/>step by step"]
  act --> bad{"Heart rate down 20%<br/>or saturation falls?"}
  bad -->|yes| rest["Stop<br/>and rest"]
  bad -->|no| next["A step further<br/>tomorrow"]
```

Point at a box to see the recommendation behind it.

A breathing tube is not a reason to stay in bed (general knowledge).
