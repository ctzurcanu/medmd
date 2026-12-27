---
title: 'Heart rehabilitation'
license: cc-by-4.0
diagram:
  summary: 'After a heart attack or heart surgery.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Myocardial infarction' }, { name: 'Coronary bypass surgery' }]
  specialties: [Cardiology, Rehabilitation]
  systems: [Cardiovascular system]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    start: [dach-rehab-2021/who]
    book: [dach-rehab-2021/when]
    safe: none
    wait: none
    test: none
    prog: [dach-rehab-2021/sup, dach-rehab-2021/dose]
    end1: [dach-rehab-2021/dose]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Heart rehabilitation' }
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
  start["After a heart attack, stent<br/>or bypass surgery"] --> book["Book a place before<br/>leaving hospital"]
  book --> safe{"Unstable chest pain, heart<br/>failure or rhythm?"}
  safe -->|yes| wait["Treat first"]
  wait --> safe
  safe -->|no| test["Exercise test to<br/>set the level"]
  test --> prog["Supervised programme within 3 months:<br/>exercise, medicines, food, smoking, mood"]
  prog --> end1["At least 1,000 minutes;<br/>then a heart group near home"]
```

Point at a box to see the recommendation behind it.

Booking early, the exercise test and the heart group are general knowledge.
