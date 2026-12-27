---
title: 'Heat stroke'
license: cc-by-4.0
diagram:
  summary: 'Cool first, transport second.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Heat stroke' }]
  specialties: [Emergency medicine, Intensive care]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    conf: [cn-heat-2019/dont]
    mild: none
    worse: none
    good: none
    help: none
    cool: [cn-heat-2019/how, cn-heat-2019/goal]
    iv: [cn-heat-2019/fluid, cn-heat-2019/nodrink]
    hosp: [cn-heat-2019/goal]
    keep: [cn-heat-2019/keep]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Heat stroke' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Unwell in heat or<br/>after hard effort"] --> conf{"Confused, fits, unconscious,<br/>or very hot?"}
  conf -->|no| mild["Shade, lie down, drink,<br/>wet skin and fan"]
  mild --> worse{"Better in<br/>30 minutes?"}
  worse -->|yes| good["Rest for<br/>the day"]
  worse -->|no| help["Emergency<br/>number"]
  conf -->|yes| help
  help --> cool["Cool now: cold water bath, or water, ice<br/>and wind; under 39 °C in 30 minutes"]
  cool --> iv["1.5–2 litres into a vein; nothing<br/>to drink if not awake"]
  iv --> hosp["Stop fast cooling<br/>at 38.5 °C"]
  hosp --> keep["Hospital: hold 37–38.5 °C; watch<br/>muscles, liver, kidneys, clotting"]
```

Point at a box to see the recommendation behind it.

The steps for mild illness and what to watch are general knowledge. Paracetamol does not help in heat stroke. Older people and people with a weak heart need less fluid.
