---
title: 'Burns: the first day'
license: za-ndoh
diagram:
  summary: 'How much fluid, and how fast.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Burns' }]
  specialties: [Emergency medicine, Surgery]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-emerg/bu3]
    big: [za-emerg/bu2]
    dr: [za-emerg/bu2]
    calc: [za-emerg/bu1]
    half: [za-emerg/bu1]
    rest: [za-emerg/bu1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Burns: the first day' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Burn: cool, cover, pain relief,<br/>tetanus vaccine"] --> big{"Over 10% of the<br/>body surface?"}
  big -->|no| dr["Drinks are enough"]
  big -->|yes| calc["4 ml × kg × % burnt<br/>in 24 hours"]
  calc --> half["Half in the first<br/>8 hours"]
  half --> rest["The rest over<br/>16 hours; adjust"]
```

Point at a box to see the recommendation behind it.

The hand of the patient, with the fingers, is about 1% of the body surface. Cooling and covering are general knowledge, not taken from the part that was read.
