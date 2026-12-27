---
title: 'Myasthenia gravis'
license: cc-by-nc-4.0
diagram:
  summary: 'Tablets, steroids and the crisis.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Myasthenia gravis' }]
  specialties: [Neurology]
  systems: [Nervous system, Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [sanem-mg-2025/pyr]
    cri: [sanem-mg-2025/cri]
    icu: [sanem-mg-2025/cri]
    pyr: [sanem-mg-2025/pyr]
    w: [sanem-mg-2025/ocu, sanem-mg-2025/gen]
    ey: [sanem-mg-2025/ocu]
    ge: [sanem-mg-2025/gen]
    thy: [sanem-mg-2025/thy]
    ref: [sanem-mg-2025/ref]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Myasthenia gravis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:cri', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Weak muscles that tire;<br/>diagnosis made"] --> cri{"Trouble breathing<br/>or swallowing?"}
  cri -->|yes| icu["Crisis: intensive care, immunoglobulin<br/>or plasma exchange"]
  cri -->|no| pyr["Pyridostigmine"]
  pyr --> w{"Still weak?"}
  w -->|eyes only| ey["Corticosteroid"]
  w -->|whole body| ge["Corticosteroid and a<br/>steroid-sparing medicine"]
  ge --> thy["Chest scan: thymoma?<br/>Remove the thymus?"]
  ge -->|no answer| ref["Newer medicines or<br/>regular immunoglobulin"]
```

Point at a box to see the recommendation behind it.

Some antibiotics and other medicines make myasthenia worse: always check first. That is general knowledge.
