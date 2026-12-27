---
title: 'Anticoagulants and low platelets in cancer'
license: cc-by-4.0
diagram:
  summary: 'How to adjust the dose by the platelet count.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Venous thromboembolism' }, { name: 'Thrombocytopenia' }]
  specialties: [Oncology, Haematology]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    full: [seom-vte-2023/p50]
    new: [seom-vte-2023/p25]
    tr: [seom-vte-2023/p25]
    red: [seom-vte-2023/p25]
    hold: [seom-vte-2023/p0]
    back: [seom-vte-2023/p0]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Anticoagulants and low platelets in cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Platelets<br/>(× 10⁹/l)?"} -->|50 to 100| full["Full dose"]
  start -->|25 to 50| new{"New clot or<br/>high risk?"}
  start -->|below 25| hold["Hold, case by case"]
  new -->|yes| tr["Full-dose LMWH with<br/>platelet transfusion"]
  new -->|no| red["LMWH at half or<br/>preventive dose"]
  hold --> back["Restart as soon as<br/>platelets allow"]
  red --> back
  tr --> back
```

Point at a box to see the recommendation behind it.

Below 50, LMWH is suggested over tablets.
