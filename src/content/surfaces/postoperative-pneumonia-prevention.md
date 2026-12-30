---
title: "Preventing pneumonia after surgery"
license: us-government-work
diagram:
  summary: "Use breathing exercises, safe mobilisation and early rehabilitation after an operation."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Postoperative pneumonia" }]
  specialties: [Surgery, Physiotherapy]
  systems: [Respiratory system]
  stages: [Prevention]
  patients: [Adults]
  boxes:
    start: [jts-ventilator-pneumonia-2020/p7-mobility]
    safe: [jts-ventilator-pneumonia-2020/p7-mobility]
    activity: [jts-ventilator-pneumonia-2020/p7-mobility]
    spirometry: [jts-ventilator-pneumonia-2020/p7-spirometry]
    rehab: [jts-ventilator-pneumonia-2020/p7-rehabilitation]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Preventing pneumonia after surgery" }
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
  start["Adult recovering from surgery"] --> safe{"Deep breathing and movement<br/>medically appropriate?"}
  safe -->|yes| activity["Encourage deep breaths,<br/>movement in bed and walking"]
  activity --> spirometry["Include incentive spirometry<br/>in postoperative respiratory care"]
  spirometry --> rehab["Begin rehabilitation<br/>as early as feasible"]
  safe -->|limited| rehab
```

Point at a box to see its supporting recommendation.

The treating team sets activity limits. This pathway addresses pneumonia prevention in postoperative patients.
