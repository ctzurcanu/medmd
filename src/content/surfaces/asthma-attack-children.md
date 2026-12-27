---
title: 'Asthma attack in children'
license: za-ndoh
diagram:
  summary: 'By severity, with the next step when it does not help.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Asthma attack' }]
  specialties: [Paediatrics, Emergency medicine, Pulmonology]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [za-kid-resp/a1]
    sev: [za-kid-resp/a1]
    mi: [za-kid-resp/a2]
    m2: [za-kid-resp/a3]
    ip: [za-kid-resp/a3]
    se: [za-kid-resp/a4]
    s2: [za-kid-resp/a4]
    mag: [za-kid-resp/a4]
    li: [za-kid-resp/a5]
    home: [za-kid-resp/a2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Asthma attack in children' }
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
  start["Asthma attack: oxygen level,<br/>breathing, speech"] --> sev{"How severe?"}
  sev -->|mild or moderate| mi["Salbutamol by spacer every 20 minutes<br/>and prednisone"]
  mi --> m2{"Better after<br/>1 hour?"}
  m2 -->|no| ip["Add ipratropium"]
  m2 -->|yes| home["Watch, then<br/>home plan"]
  sev -->|severe| se["Oxygen, salbutamol with ipratropium<br/>every 20 minutes, prednisone"]
  ip -->|no better| se
  se --> s2{"Better after<br/>2 hours?"}
  s2 -->|no| mag["Magnesium by vein,<br/>high care"]
  s2 -->|yes| home
  sev -->|life-threatening| li["Nebuliser every 15 minutes, hydrocortisone,<br/>magnesium, intensive care"]
```

Point at a box to see the recommendation behind it.

A silent chest, blue colour or drowsiness are life-threatening signs (general knowledge). For adults see [asthma attack in adults](../asthma-attack-adults/).
