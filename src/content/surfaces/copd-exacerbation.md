---
title: 'COPD exacerbation'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Steroids, antibiotics and help with breathing.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chronic obstructive pulmonary disease' }]
  specialties: [Emergency medicine, Respiratory medicine]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    base: [sts-copd-2024/ster, sts-copd-2024/abx]
    co2: [sts-copd-2024/niv]
    niv: [sts-copd-2024/niv]
    home: [sts-copd-2024/home]
    out: [sts-copd-2024/home]
    ward: [sts-copd-2024/home]
    two: [sts-copd-2024/nivh]
    nivh: [sts-copd-2024/nivh]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'COPD exacerbation' }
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
  start["Sudden worsening<br/>of COPD"] --> base["Bronchodilators, systemic steroid<br/>for 7 days or less,<br/>antimicrobial"]
  base --> co2{"High CO2 with<br/>respiratory failure?"}
  co2 -->|yes| niv["Non-invasive<br/>ventilation"]
  co2 -->|no| home{"Meets criteria for<br/>care at home?"}
  home -->|yes| out["Treat at home or<br/>discharge early"]
  home -->|no| ward["Hospital care"]
  niv --> two{"CO2 still high<br/>after two weeks?"}
  two -->|yes| nivh["Consider ventilation<br/>at home"]
```

Point at a box to see the recommendation behind it.


