---
title: 'Plantar heel pain'
license: cc-by-4.0
diagram:
  summary: 'Taping, stretching and advice first.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Plantar heel pain' }]
  specialties: [General practice, Physiotherapy]
  systems: [Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [php-2021/core]
    w4: [php-2021/eswt]
    eswt: [php-2021/eswt]
    w12: [php-2021/orth]
    orth: [php-2021/orth]
    go: [php-2021/core]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Plantar heel pain' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Taping, plantar fascia stretching<br/>and individual advice"] --> w4{"Better after<br/>about 4 weeks?"}
  w4 -->|yes| go["Continue"]
  w4 -->|no| eswt["Add shockwave therapy"]
  eswt --> w12{"Better by about<br/>12 weeks?"}
  w12 -->|yes| go
  w12 -->|no| orth["Add custom orthoses"]
```

Point at a box to see the recommendation behind it.

The advice covers load, footwear, weight and other conditions, chosen for each person.
