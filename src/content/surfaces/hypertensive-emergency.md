---
title: 'Very high blood pressure with organ damage'
license: za-ndoh
diagram:
  summary: 'How far and how fast to lower it.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hypertension' }]
  specialties: [Cardiology, Emergency medicine]
  systems: [Cardiovascular system, Nervous system, Urinary system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    org: [za-cardio/he1]
    slow: [za-cardio/he1]
    icu: [za-cardio/he1]
    hf: [za-cardio/he2]
    nit: [za-cardio/he2]
    lab: [za-cardio/he2]
    tgt: [za-cardio/he1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Very high blood pressure with organ damage' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:hf', to: heart, type: shown-on-body }
  - { from: 'box:org', to: brain, type: shown-on-body }
  - { from: 'box:org', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Blood pressure<br/>very high"] --> org{"New damage to brain, heart,<br/>eyes or kidneys?"}
  org -->|no| slow["Tablets; lower over<br/>days, not hours"]
  org -->|yes| icu["High care, medicine<br/>by vein"]
  icu --> hf{"Heart failure<br/>or chest pain?"}
  hf -->|yes| nit["Nitrate and furosemide"]
  hf -->|no| lab["Labetalol"]
  nit --> tgt["At most 25% lower in 2 hours, about<br/>160/100 in the next 2–6"]
  lab --> tgt
```

Point at a box to see the recommendation behind it.

Stroke has other limits: see [stroke, the first hours](../stroke-first-hours/). In pregnancy see [severe high blood pressure in pregnancy](../severe-hypertension-pregnancy/).
