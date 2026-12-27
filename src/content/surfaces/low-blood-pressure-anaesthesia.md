---
title: 'Low blood pressure under anaesthesia'
license: za-ndoh
diagram:
  summary: 'Cause and fluid first, then a medicine.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hypotension' }]
  specialties: [Anaesthesia]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-ana/h1]
    fl: [za-ana/h1]
    hr: [za-ana/h2, za-ana/h3]
    eph: [za-ana/h2]
    phe: [za-ana/h2]
    bet: [za-ana/h2]
    ok: [za-ana/h1]
    adr: [za-ana/h2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Low blood pressure under anaesthesia' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Low blood pressure: bleeding, deep<br/>anaesthesia, allergy, spinal?"] --> fl["Treat the cause,<br/>fluid"]
  fl --> hr{"Pulse slow?"}
  hr -->|yes| eph["Ephedrine"]
  hr -->|no| phe["Phenylephrine or<br/>ephedrine"]
  eph --> bet{"Better?"}
  phe --> bet
  bet -->|yes| ok["Watch on"]
  bet -->|no| adr["Adrenaline<br/>infusion"]
```

Point at a box to see the recommendation behind it.

Phenylephrine can slow the pulse, so it is stopped then.
