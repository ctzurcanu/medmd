---
title: 'Red cells that break down too fast'
license: za-ndoh
diagram:
  summary: 'Coombs test splits the causes.'
  topic: Blood
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Haemolytic anaemia' }, { name: 'G6PD deficiency' }]
  specialties: [Haematology, Internal medicine]
  systems: [Blood, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-blood/a1]
    co: [za-blood/a2]
    ai: [za-blood/a2]
    sm: [za-blood/t1]
    ttp: [za-blood/t1]
    oth: [za-blood/a4]
    tr: [za-blood/a3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Red cells that break down too fast' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spleen, label: Spleen, latin: 'splen', select: ['ZA:Spleen'], around: [skeletal, digestive] }
links:
  - { from: 'box:start', to: spleen, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Anaemia with high LDH, bilirubin<br/>and reticulocytes"] --> co{"Coombs test<br/>positive?"}
  co -->|yes| ai["Prednisone 1 mg/kg a day,<br/>folic acid"]
  co -->|no| sm{"Broken cells and<br/>low platelets?"}
  sm -->|yes| ttp["Emergency:<br/>think of TTP"]
  sm -->|no| oth["Infection, inherited disease; avoid<br/>triggers in G6PD deficiency"]
  ai --> tr["Transfuse only when<br/>in danger"]
```

Point at a box to see the recommendation behind it.

See [low platelets](../low-platelets/).
