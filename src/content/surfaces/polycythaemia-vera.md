---
title: 'Polycythaemia vera'
license: cc-by-4.0
diagram:
  summary: 'Haematocrit below 0.45, and who needs more.'
  topic: Blood
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Polycythaemia vera' }]
  specialties: [Haematology]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [bsh-pv-2018/cvd]
    ven: [bsh-pv-2018/hct]
    risk: [bsh-pv-2018/risk]
    cyto: [bsh-pv-2018/cyto, bsh-pv-2018/preg]
    low: [bsh-pv-2018/hct]
    clot: [bsh-pv-2018/vte, bsh-pv-2018/svt]
    ac: [bsh-pv-2018/vte, bsh-pv-2018/svt]
    fu: [bsh-pv-2018/itch, bsh-pv-2018/cvd]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Polycythaemia vera' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spleen, label: Spleen, latin: 'splen', select: ['ZA:Spleen'], around: [skeletal, digestive] }
links:
  - { from: 'box:cyto', to: spleen, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Confirmed: control pressure,<br/>lipids, diabetes, smoking"] --> ven["Venesection to keep the<br/>haematocrit below 0.45"]
  ven --> risk{"65 or older, or an<br/>earlier clot?"}
  risk -->|yes| cyto["Add a medicine to lower<br/>the blood counts"]
  risk -->|no| low["Venesection; review the<br/>risk regularly"]
  cyto --> clot{"Venous clot?"}
  clot -->|yes| ac["Long-term anticoagulation,<br/>by bleeding risk"]
  clot -->|no| fu["Follow up; antihistamine<br/>for itching"]
  low --> fu
  ac --> fu
```

Point at a box to see the recommendation behind it.

Before a pregnancy, hydroxycarbamide and anagrelide are stopped at least 3 months ahead in both partners.
