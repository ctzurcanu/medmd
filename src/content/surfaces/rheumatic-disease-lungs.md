---
title: 'Lung scarring in rheumatic disease'
license: cc-by-nc-4.0
diagram:
  summary: 'Who to scan, how to follow, and when to add nintedanib.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Interstitial lung disease' }, { name: 'Rheumatoid arthritis' }]
  specialties: [Respiratory medicine, Rheumatology]
  systems: [Respiratory system]
  stages: [Screening, Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [ers-ctd-ild-2025/scr, ers-ctd-ild-2025/scr2]
    ct: [ers-ctd-ild-2025/ct]
    no: [ers-ctd-ild-2025/scr]
    tx: [ers-ctd-ild-2025/ssc, ers-ctd-ild-2025/iim, ers-ctd-ild-2025/ra]
    fu: [ers-ctd-ild-2025/pft]
    prog: [ers-ctd-ild-2025/nin]
    nin: [ers-ctd-ild-2025/nin]
    go: [ers-ctd-ild-2025/pft]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Lung scarring in rheumatic disease' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:ct', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Systemic sclerosis, or myositis, rheumatoid<br/>or Sjögren disease with<br/>risk factors"] --> ct{"Lung disease on<br/>high-resolution CT?"}
  ct -->|no| no["Stay alert for<br/>symptoms"]
  ct -->|yes| tx["Immunosuppression chosen<br/>by the disease"]
  tx --> fu["Lung function every 3 to 6 months,<br/>later every 6 to 12"]
  fu --> prog{"Fibrosis<br/>getting worse?"}
  prog -->|yes| nin["Add nintedanib"]
  prog -->|no| go["Continue"]
```

Point at a box to see the recommendation behind it.

Lung function tests alone miss early disease. For systemic sclerosis see [lungs in systemic sclerosis](../systemic-sclerosis-lung/).
