---
title: 'Narrow aortic valve'
license: cc-by-4.0
diagram:
  summary: 'A murmur, then breathlessness: when to replace.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Aortic stenosis' }]
  specialties: [Cardiology]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults, Older people]
  boxes:
    start: none
    echo: [kse-valve-2024/sev]
    sev: [kse-valve-2024/sev]
    fu: [kse-valve-2024/fu, kse-valve-2024/bp]
    sym: [kse-valve-2024/sym]
    hid: [kse-valve-2024/ex, kse-valve-2024/very]
    six: [kse-valve-2024/fu]
    age: [kse-valve-2024/age]
    surg: [kse-valve-2024/age]
    tavr: [kse-valve-2024/age]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Narrow aortic valve' }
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
  start["Murmur; breathless, chest pain or<br/>faint on effort"] --> echo["Ultrasound<br/>of the heart"]
  echo --> sev{"Severe: opening<br/>1 cm² or less?"}
  sev -->|no| fu["Again in 1 year if moderate,<br/>2–3 years if mild"]
  sev -->|yes| sym{"Symptoms?"}
  sym -->|no| hid{"Exercise test abnormal,<br/>or very severe?"}
  hid -->|no| six["Again every<br/>6 months"]
  hid -->|yes| age{"75 or over, or<br/>high risk?"}
  sym -->|yes| age
  age -->|no| surg["Surgical<br/>valve"]
  age -->|yes| tavr["Valve through<br/>the groin (TAVR)"]
```

Point at a box to see the recommendation behind it.

Once symptoms begin, waiting is dangerous (general knowledge). Tell the doctor before any other operation.
