---
title: "Ventilator dyssynchrony during desaturation in flight"
license: us-government-work
diagram:
  summary: "Check for pleural complications and interpret different trends in volume and pressure control."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Hypoxaemia" }, { name: "Patient–ventilator dyssynchrony" }]
  specialties: [Intensive care, Anaesthesia]
  systems: [Respiratory system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [jts-transport-ventilation-2025/p12-dyssynchrony]
    pleura: [jts-transport-ventilation-2025/p12-pleura]
    mode: [jts-transport-ventilation-2025/p12-volume, jts-transport-ventilation-2025/p12-pressure]
    volume: [jts-transport-ventilation-2025/p12-volume]
    pressure: [jts-transport-ventilation-2025/p12-pressure]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Ventilator dyssynchrony during desaturation in flight" }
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
  start["Ventilated adult out of synchrony<br/>during desaturation in flight"] --> pleura["Check for pleural air or blood<br/>Review lung ultrasound and drains"]
  pleura --> mode{"Which ventilation mode?"}
  mode -->|volume cycled| volume["Review peak airway<br/>pressure trend"]
  mode -->|pressure control| pressure["Look for a fall in tidal volume<br/>at unchanged driving pressure"]
```

Point at a box to see its supporting recommendation.

The Critical Care Air Transport Team (CCATT) highlights these diagnostic checks during emergency support. Suspected pneumothorax with circulatory compromise may require immediate decompression. See [initial desaturation care](../air-transport-ventilation-desaturation/).
