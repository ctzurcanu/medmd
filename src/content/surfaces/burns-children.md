---
title: 'Burns in children'
license: za-ndoh
diagram:
  summary: 'Cooling, fluids and feeding on the first day.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Burn' }]
  specialties: [Paediatrics, Emergency medicine, Surgery]
  systems: [Skin]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [za-kid-em/b1]
    big: [za-kid-em/b2]
    sm: [za-kid-em/b4]
    fl: [za-kid-em/b2]
    ur: [za-kid-em/b3]
    more: [za-kid-em/b3]
    go: [za-kid-em/b4]
    smoke: [za-kid-em/b1]
    ox: [za-kid-em/b1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Burns in children' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Burn: cold water for<br/>up to 20 minutes"] --> smoke{"Smoke, or over<br/>10% burned?"}
  smoke -->|yes| ox["High-flow oxygen"]
  smoke -->|no| sm["Dressing, pain relief,<br/>tetanus vaccine"]
  ox --> big{"Over 10%<br/>burned?"}
  big -->|no| sm
  big -->|yes| fl["4 ml/kg for each percent in 24 hours,<br/>half in 8 hours, plus daily fluids"]
  fl --> ur{"Urine at least<br/>1 ml/kg an hour?"}
  ur -->|no| more["Half as much<br/>fluid again"]
  ur -->|yes| go["Feed within 6 hours;<br/>refer major burns"]
  more --> ur
```

Point at a box to see the recommendation behind it.

The 8 hours count from the burn, not from arrival. Antibiotics only for infection. See [burn first aid](../burn-first-aid/).
