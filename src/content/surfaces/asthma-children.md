---
title: 'Asthma in children'
license: za-ndoh
diagram:
  summary: 'Steps by age.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Asthma' }]
  specialties: [Paediatrics, Pulmonology]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [za-kid-resp/c1, za-kid-resp/c2]
    age: [za-kid-resp/c1, za-kid-resp/c2]
    y1: [za-kid-resp/c1]
    yc: [za-kid-resp/c1, za-kid-resp/c3]
    y2: [za-kid-resp/c1]
    y3: [za-kid-resp/c1, za-kid-resp/c4]
    o1: [za-kid-resp/c2]
    oc: [za-kid-resp/c3]
    up: [za-kid-resp/c2, za-kid-resp/c3]
    down: [za-kid-resp/c3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Asthma in children' }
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
  start["Asthma in<br/>a child"] --> age{"Under 6 years?"}
  age -->|yes| y1["Salbutamol by spacer<br/>when needed"]
  y1 --> yc{"Controlled?"}
  yc -->|no| y2["Add a low-dose inhaled steroid,<br/>then twice a day"]
  y2 -->|still not| y3["Refer"]
  age -->|no| o1["Inhaled steroid with every reliever,<br/>or budesonide-formoterol"]
  o1 --> oc{"Controlled?"}
  yc -->|yes| down["After 2–3 good months,<br/>one step down"]
  oc -->|yes| down
  oc -->|no| up["Check technique,<br/>step up"]
  up -->|still not| y3
```

Point at a box to see the recommendation behind it.

Checking inhaler technique first is general knowledge. For an attack see [asthma attack in children](../asthma-attack-children/).
