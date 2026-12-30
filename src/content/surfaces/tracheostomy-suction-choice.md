---
title: "Choosing a suction system for a tracheostomy"
license: us-government-work
diagram:
  summary: "Match continuous or intermittent ventilation to closed or open airway suction."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Tracheostomy" }, { name: "Ventilator-associated pneumonia" }]
  specialties: [Intensive care]
  systems: [Respiratory system]
  stages: [Prevention]
  patients: [Adults]
  boxes:
    start: [jts-ventilator-pneumonia-2020/p6-care]
    asepsis: [jts-ventilator-pneumonia-2020/p6-care]
    vent: [jts-ventilator-pneumonia-2020/p6-closed]
    closed: [jts-ventilator-pneumonia-2020/p6-closed]
    open: [jts-ventilator-pneumonia-2020/p6-open]
    sterile: [jts-ventilator-pneumonia-2020/p6-open]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Choosing a suction system for a tracheostomy" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: trachea, label: Windpipe, select: ['LOCAL:male:trachea'], view: front }
links:
  - { from: 'box:start', to: trachea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Tracheostomy patient requiring<br/>suction of secretions"] --> asepsis["Use aseptic tracheostomy care<br/>and device-specific orders"]
  asepsis --> vent{"Ventilation pattern?"}
  vent -->|continuous| closed["Use closed in-line suction"]
  vent -->|intermittent| open["Open suction is an option"]
  open --> sterile["Use a sterile single-use<br/>catheter and sterile technique"]
```

Point at a box to see its supporting recommendation.

The intervals for changing an inner cannula depend on the tracheostomy product. Follow the device-specific care order.
