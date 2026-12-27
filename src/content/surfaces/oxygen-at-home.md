---
title: 'Oxygen at home'
license: cc-by-nc-4.0
diagram:
  summary: 'Who benefits with lung disease.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'COPD' }, { name: 'Interstitial lung disease' }]
  specialties: [Pulmonology, General practice]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    rest: [ats-oxygen-2020/sev, ats-oxygen-2020/mod]
    lt: [ats-oxygen-2020/sev]
    ex: [ats-oxygen-2020/ex]
    po: [ats-oxygen-2020/ex, ats-oxygen-2020/liq]
    no: [ats-oxygen-2020/mod]
    safe: [ats-oxygen-2020/safe]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Oxygen at home' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Stable lung disease:<br/>measure oxygen"] --> rest{"Severely low<br/>at rest?"}
  rest -->|yes| lt["Oxygen 15 hours<br/>a day or more"]
  rest -->|no| ex{"Severe fall<br/>on effort?"}
  ex -->|yes| po["Portable oxygen; liquid if<br/>over 3 litres a minute"]
  ex -->|no| no["No oxygen at home"]
  lt --> safe["Teach: no smoking,<br/>no fire, no trips"]
  po --> safe
```

Point at a box to see the recommendation behind it.

Severe usually means an arterial oxygen pressure of 55 mmHg or less, or a saturation of 88% or less; that limit is general knowledge, not taken from the part that was read.
