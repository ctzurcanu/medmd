---
title: "Rapid desaturation during mechanical ventilation in flight"
license: us-government-work
diagram:
  summary: "Provide immediate oxygen support while checking equipment and airway patency."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Hypoxaemia" }, { name: "Respiratory failure" }]
  specialties: [Intensive care, Anaesthesia]
  systems: [Respiratory system]
  stages: [Treatment, Diagnosis]
  patients: [Adults]
  boxes:
    start: [jts-transport-ventilation-2025/p11-oxygen]
    severe: [jts-transport-ventilation-2025/p11-bag]
    bag: [jts-transport-ventilation-2025/p11-bag]
    supply: [jts-transport-ventilation-2025/p11-circuit]
    tube: [jts-transport-ventilation-2025/p11-airway]
    passage: [jts-transport-ventilation-2025/p12-obstruction]
    exchange: [jts-transport-ventilation-2025/p12-obstruction]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Rapid desaturation during mechanical ventilation in flight" }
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
  start["Rapid desaturation in flight<br/>Give 100% oxygen during assessment"] --> severe{"Severe desaturation?"}
  severe -->|yes| bag["Immediate manual ventilation<br/>with high-flow oxygen and PEEP"]
  severe -->|no| supply["Check oxygen delivery,<br/>circuit and ventilator"]
  bag --> supply
  supply --> tube["Check exhaled CO₂ and tube depth<br/>Assess patency and clear plugs"]
  tube --> passage{"Suction catheter<br/>difficult to pass?"}
  passage -->|yes| exchange["Consider tube exchange<br/>by the airway team"]
```

Point at a box to see its supporting recommendation.

The Critical Care Air Transport Team (CCATT) calls for support and assessment in parallel. PEEP means positive end-expiratory pressure. Reduce the oxygen concentration as saturation permits after stabilisation.
