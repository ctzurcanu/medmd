---
title: 'Medicines for shock'
license: za-ndoh
diagram:
  summary: 'Raising the blood pressure step by step.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Shock' }]
  specialties: [Intensive care, Emergency medicine]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-icu/h1]
    ok: [za-icu/h1]
    w: [za-icu/h1]
    heart: [za-icu/h3]
    dob: [za-icu/h3]
    adr: [za-icu/h2]
    more: [za-icu/h4]
    hc: [za-icu/h4]
    go: [za-icu/h2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Medicines for shock' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:heart', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Shock: fluid first, treat<br/>the cause"] --> ok{"Mean pressure<br/>over 65?"}
  ok -->|yes| w["Watch on"]
  ok -->|no| heart{"Weak heart?"}
  heart -->|yes| dob["Dobutamine"]
  heart -->|no| adr["Adrenaline, target<br/>within 30 minutes"]
  adr --> more{"High dose for over<br/>4 hours?"}
  more -->|yes| hc["Add hydrocortisone"]
  more -->|no| go["Reduce when<br/>possible"]
```

Point at a box to see the recommendation behind it.

Many countries use noradrenaline first; this path is the one of South Africa's public hospitals. See [sepsis in adults](../sepsis-adults/).
