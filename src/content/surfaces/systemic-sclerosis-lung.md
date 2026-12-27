---
title: 'Systemic sclerosis: lung disease'
license: cc-by-nc-4.0
diagram:
  summary: 'Screening everyone and treating lung fibrosis.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Systemic sclerosis' }, { name: 'Interstitial lung disease' }]
  specialties: [Rheumatology, Respiratory medicine]
  systems: [Respiratory system, Immune system]
  stages: [Screening, Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [bsr-ssc-2024/base]
    ild: [bsr-ssc-2024/base]
    no: none
    early: [bsr-ssc-2024/toci]
    toci: [bsr-ssc-2024/toci]
    mmf: [bsr-ssc-2024/mmf]
    fu: [bsr-ssc-2024/pft]
    prog: [bsr-ssc-2024/pft]
    cont: [bsr-ssc-2024/supp]
    add: [bsr-ssc-2024/resc, bsr-ssc-2024/nint]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Systemic sclerosis: lung disease' }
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
  start["Systemic sclerosis: chest HRCT and<br/>lung function for everyone"] --> ild{"Lung disease that<br/>needs treatment?"}
  ild -->|no| no["Follow up"]
  ild -->|yes| early{"Early diffuse, raised markers,<br/>topoisomerase antibodies?"}
  early -->|yes| toci["Consider<br/>tocilizumab"]
  early -->|no| mmf["Mycophenolate; rituximab or<br/>cyclophosphamide instead"]
  toci --> fu["Lung function every<br/>3 to 6 months"]
  mmf --> fu
  fu --> prog{"Getting worse?"}
  prog -->|no| cont["Continue, with pulmonary<br/>rehabilitation"]
  prog -->|yes| add["Nintedanib for fibrosis; consider<br/>rituximab or tocilizumab"]
```

Point at a box to see the recommendation behind it.


