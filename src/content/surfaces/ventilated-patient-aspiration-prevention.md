---
title: "Preventing aspiration during mechanical ventilation"
license: us-government-work
diagram:
  summary: "Check positioning, verify feeding tube placement and review whether tubes are still needed."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Aspiration pneumonia" }, { name: "Ventilator-associated pneumonia" }]
  specialties: [Intensive care]
  systems: [Respiratory system, Digestive system]
  stages: [Prevention]
  patients: [Adults]
  boxes:
    start: [jts-ventilator-pneumonia-2020/p6-elevate]
    elevate: [jts-ventilator-pneumonia-2020/p6-elevate]
    position: [jts-ventilator-pneumonia-2020/p6-elevate]
    feeding: [jts-ventilator-pneumonia-2020/p6-placement]
    placement: [jts-ventilator-pneumonia-2020/p6-placement]
    review: [jts-ventilator-pneumonia-2020/p6-remove]
    remove: [jts-ventilator-pneumonia-2020/p6-remove]
    oral: [jts-ventilator-pneumonia-2020/p7-hygiene]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Preventing aspiration during mechanical ventilation" }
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
  start["Ventilated adult at risk<br/>of aspiration"] --> elevate{"Safe to raise the<br/>head of the bed?"}
  elevate -->|yes| position["Elevate by 30–45 degrees"]
  position --> feeding{"Feeding tube to be used?"}
  elevate -->|no| feeding
  feeding -->|yes| placement["Confirm tube position before use"]
  feeding -->|no| review{"Any tubes no<br/>longer indicated?"}
  placement --> review
  review -->|yes| remove["Arrange appropriate removal"]
  remove --> oral["Maintain regular oral hygiene"]
  review -->|no| oral
```

Point at a box to see its supporting recommendation.

A toothbrush or oral sponge helps remove debris. JTS advises against routine chlorhexidine oral decontamination. Review airway safety separately before extubation.
