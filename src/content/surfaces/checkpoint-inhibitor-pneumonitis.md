---
title: "Pneumonitis during checkpoint inhibitor therapy"
license: nci-text
diagram:
  summary: "Follow grade 2 or higher pneumonitis closely after interrupting treatment."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Immune checkpoint inhibitor pneumonitis" }]
  specialties: [Oncology, Pulmonology]
  systems: [Respiratory system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [nci-cardiopulmonary-hp/pneumonitis]
    hold: [nci-cardiopulmonary-hp/pneumonitis]
    review: [nci-cardiopulmonary-hp/pneumonitis]
    progress: [nci-cardiopulmonary-hp/pneumonitis-worse]
    more: [nci-cardiopulmonary-hp/pneumonitis-worse]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Pneumonitis during checkpoint inhibitor therapy" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Confirmed checkpoint inhibitor<br/>pneumonitis, grade 2 or higher"] --> hold["Withhold checkpoint therapy<br/>and give corticosteroids"]
  hold --> review["Monitor closely"]
  review --> progress{"Worsening pneumonitis?"}
  progress -->|yes| more["Consider further immunosuppression<br/>Benefit is uncertain"]
  progress -->|no| review
```

Point at a box to see its supporting recommendation.

This covers the initial treatment response after the oncology team has assigned a grade. It does not determine whether immunotherapy can be restarted.
