---
title: 'Cocaine, amphetamine and cannabis use disorder'
license: us-public-domain
diagram:
  summary: 'Talking treatments by substance.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cocaine use disorder' }, { name: 'Amphetamine use disorder' }, { name: 'Cannabis use disorder' }]
  specialties: [Addiction medicine, Psychiatry, General practice]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [va-sud-2021/nomed]
    w: [va-sud-2021/coc, va-sud-2021/met, va-sud-2021/can]
    coc: [va-sud-2021/coc]
    met: [va-sud-2021/met]
    can: [va-sud-2021/can]
    all: [va-sud-2021/nomed]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cocaine, amphetamine and cannabis use disorder' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Use disorder without<br/>a proven medicine"] --> w{"Which substance?"}
  w -->|cocaine| coc["Cognitive or recovery therapy, or<br/>rewards with another therapy"]
  w -->|amphetamines| met["Rewards for clean tests, with<br/>another therapy"]
  w -->|cannabis| can["Cognitive or motivational<br/>therapy, or both"]
  coc --> all["Peer support; evidence for<br/>medicines is not enough"]
  met --> all
  can --> all
```

Point at a box to see the recommendation behind it.

Rewards here means contingency management.
