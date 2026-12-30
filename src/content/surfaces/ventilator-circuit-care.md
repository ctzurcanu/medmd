---
title: "When to change a ventilator circuit"
license: us-government-work
diagram:
  summary: "Distinguish soiling or malfunction from ordinary use and prevent condensate reaching the patient."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Ventilator-associated pneumonia" }]
  specialties: [Intensive care]
  systems: [Respiratory system]
  stages: [Prevention]
  patients: [Adults]
  boxes:
    start: [jts-ventilator-pneumonia-2020/p5-circuit]
    problem: [jts-ventilator-pneumonia-2020/p5-circuit]
    change: [jts-ventilator-pneumonia-2020/p5-circuit]
    keep: [jts-ventilator-pneumonia-2020/p5-circuit]
    water: [jts-ventilator-pneumonia-2020/p5-condensation]
    drain: [jts-ventilator-pneumonia-2020/p5-condensation]
    hands: [jts-ventilator-pneumonia-2020/p5-hands]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When to change a ventilator circuit" }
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
  start["Humidified ventilator circuit<br/>in use by one patient"] --> problem{"Visibly soiled or<br/>malfunctioning?"}
  problem -->|yes| change["Replace the circuit"]
  problem -->|no| keep["Keep the circuit regardless<br/>of time in use alone"]
  keep --> water{"Condensate in tubing?"}
  water -->|yes| hands["Use gloves and hand hygiene<br/>before and after handling fluid"]
  hands --> drain["Drain away from the patient<br/>and discard the liquid"]
  water -->|no| keep
```

Point at a box to see its supporting recommendation.

This concerns a circuit in use by one patient. Reusable equipment requires reprocessing between patients according to the manufacturer’s instructions.
