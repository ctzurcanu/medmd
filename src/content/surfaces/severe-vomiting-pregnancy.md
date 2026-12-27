---
title: 'Severe vomiting in pregnancy'
license: za-ndoh
diagram:
  summary: 'Fluids, then medicines step by step.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hyperemesis gravidarum' }]
  specialties: [Obstetrics, General practice]
  systems: [Digestive system, Reproductive system]
  stages: [Treatment]
  patients: [Pregnant women]
  boxes:
    start: [za-obs/v1]
    dry: [za-obs/v1]
    po: [za-obs/v2]
    iv: [za-obs/v1]
    a: [za-obs/v2]
    b: [za-obs/v3]
    c: [za-obs/v3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Severe vomiting in pregnancy' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:start', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Vomiting in early pregnancy"] --> dry{"Ketones, weight loss or<br/>cannot drink?"}
  dry -->|no| po["Small meals; pyridoxine"]
  dry -->|yes| iv["Fluids by vein, electrolytes;<br/>thyroid and ultrasound"]
  iv --> a["Pyridoxine, vitamin B,<br/>promethazine"]
  a -->|not enough| b["Add metoclopramide"]
  b -->|not enough| c["Ondansetron and<br/>dexamethasone"]
```

Point at a box to see the recommendation behind it.

Vitamin B1 is given before sugar by vein, to protect the brain; that is general knowledge.
