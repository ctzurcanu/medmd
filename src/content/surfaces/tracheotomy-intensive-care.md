---
title: 'Tracheotomy in intensive care'
license: cc-by-4.0
diagram:
  summary: 'For whom, when and how.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Respiratory failure' }]
  specialties: [Intensive care, Otorhinolaryngology]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [srlf-trach-2018/day]
    long: [srlf-trach-2018/ind, srlf-trach-2018/gbs]
    try: none
    chron: [srlf-trach-2018/chron]
    team: [srlf-trach-2018/chron]
    risk: [srlf-trach-2018/no]
    wait: [srlf-trach-2018/no]
    do: [srlf-trach-2018/perc, srlf-trach-2018/us]
    out: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Tracheotomy in intensive care' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: trachea, label: Windpipe, latin: 'trachea', select: ['LOCAL:male:trachea'], view: front }
links:
  - { from: 'box:do', to: trachea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["On the ventilator<br/>for over 4 days"] --> long{"Weaning will take long, or<br/>nerves and muscles weak?"}
  long -->|no| try["Try daily to<br/>take the tube out"]
  long -->|yes| chron{"Lung disease that<br/>will not heal?"}
  chron -->|yes| team["Decide with several specialists,<br/>patient and family"]
  chron -->|no| risk{"Bleeding risk, or breathing<br/>or pressure unstable?"}
  team --> risk
  risk -->|yes| wait["Wait"]
  risk -->|no| do["Through the skin, with ultrasound<br/>and bronchoscope"]
  do --> out["Speak, swallow; remove the<br/>tube as soon as possible"]
```

Point at a box to see the recommendation behind it.

The last step is general knowledge.
