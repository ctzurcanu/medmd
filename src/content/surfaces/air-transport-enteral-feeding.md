---
title: "Tube feeding during air transport"
license: us-government-work
diagram:
  summary: "Weigh aspiration and hypoglycaemia risks in ventilated patients receiving tube feeds."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Respiratory failure" }]
  specialties: [Intensive care, Nutrition]
  systems: [Digestive system, Respiratory system]
  stages: [Prevention, Treatment]
  patients: [Adults]
  boxes:
    start: [jts-transport-ventilation-2025/p6-stomach]
    site: [jts-transport-ventilation-2025/p6-postpyloric]
    continuefeed: [jts-transport-ventilation-2025/p6-postpyloric]
    risk: [jts-transport-ventilation-2025/p6-glucose]
    monitor: [jts-transport-ventilation-2025/p6-glucose]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Tube feeding during air transport" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, select: ['ZA:Stomach'], view: front }
links:
  - { from: 'box:start', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Ventilated adult receiving tube feeds<br/>Plan gastric decompression for<br/>take-off and landing"] --> site{"Post-pyloric feeding<br/>and protected airway?"}
  site -->|yes| continuefeed["Continuing enteral feeding<br/>may be appropriate"]
  site -->|gastric feeding| risk{"Feeds must stop and<br/>hypoglycaemia risk present?"}
  risk -->|yes| monitor["Monitor glucose and plan<br/>glucose support as needed"]
```

Point at a box to see its supporting recommendation.

The Critical Care Air Transport Team (CCATT) describes a protected airway here as an endotracheal or tracheostomy tube with an inflated cuff. The chart covers the two feeding situations shown.
