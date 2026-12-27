---
title: 'Complex regional pain syndrome'
license: cc-by-4.0
diagram:
  summary: 'Pain far beyond the injury.'
  topic: "Bones, joints and pain"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Complex regional pain syndrome' }]
  specialties: [Pain medicine, Rehabilitation]
  systems: [Musculoskeletal system, Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    bud: [rsdsa-crps-2022/bud]
    other: none
    move: [rsdsa-crps-2022/pt, rsdsa-crps-2022/water]
    warm: [rsdsa-crps-2022/med]
    anti: [rsdsa-crps-2022/med]
    nerve: none
    ok: [rsdsa-crps-2022/pt]
    on: [rsdsa-crps-2022/pt]
    clin: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Complex regional pain syndrome' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Weeks after an injury: burning pain,<br/>swelling, change of colour or sweat"] --> bud{"Symptom in 3 of 4 groups<br/>and sign in 2?"}
  bud -->|no| other["Look for infection,<br/>clot, nerve damage"]
  bud -->|yes| move["Move it from the first day:<br/>therapy, mirror, water"]
  move --> warm{"Warm, red,<br/>swollen?"}
  warm -->|yes| anti["Short course of<br/>corticosteroid"]
  warm -->|no| nerve["Medicine for<br/>nerve pain"]
  anti --> ok{"Uses the<br/>limb again?"}
  nerve --> ok
  ok -->|yes| on["Go on<br/>with exercise"]
  ok -->|no| clin["Pain clinic"]
```

Point at a box to see the recommendation behind it.

The groups: feeling, colour or temperature, sweat or swelling, movement. Mirror therapy, nerve pain medicine and the pain clinic are general knowledge. Do not immobilise.
