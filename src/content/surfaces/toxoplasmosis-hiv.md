---
title: 'Toxoplasmosis of the brain with HIV'
license: za-ndoh
diagram:
  summary: 'Three phases of treatment.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Toxoplasmosis' }]
  specialties: [Infectious diseases, Neurology]
  systems: [Nervous system, Immune system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-hiv/t1]
    a: [za-hiv/t1]
    b: [za-hiv/t1]
    c: [za-hiv/t2]
    cd: [za-hiv/t2]
    stop: [za-hiv/t2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Toxoplasmosis of the brain with HIV' }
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
  start["Toxoplasmosis of the<br/>brain with HIV"] --> a["Co-trimoxazole, high dose,<br/>28 days"]
  a --> b["Half the dose for<br/>3 months"]
  b --> c["Daily dose to<br/>prevent a relapse"]
  c --> cd{"CD4 over 200 for<br/>6 months?"}
  cd -->|yes| stop["Stop"]
  cd -->|no| c
```

Point at a box to see the recommendation behind it.

Antiretroviral treatment is needed too: see [starting HIV treatment](../hiv-starting-treatment/).
