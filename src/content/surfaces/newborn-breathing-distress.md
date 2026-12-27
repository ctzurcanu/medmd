---
title: 'Early baby with breathing distress'
license: cc-by-4.0
diagram:
  summary: 'Help to breathe, and when to give surfactant.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Respiratory distress syndrome' }]
  specialties: [Neonatology]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Newborns]
  boxes:
    start: [rds-2022/cord, rds-2022/warm]
    br: [rds-2022/cpap, rds-2022/tube]
    cp: [rds-2022/cpap, rds-2022/ox]
    vent: [rds-2022/tube]
    need: [rds-2022/surf]
    su: [rds-2022/surf]
    tsu: [rds-2022/tube]
    keep: [rds-2022/sat, rds-2022/caf]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Early baby with breathing distress' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Born early: wait 60 seconds with<br/>the cord, keep warm"] --> br{"Breathing<br/>on its own?"}
  br -->|yes| cp["CPAP 6–8 cm H₂O,<br/>little oxygen"]
  br -->|no| vent["Breaths by mask; tube<br/>only if that fails"]
  cp --> need{"Needs over<br/>30% oxygen?"}
  need -->|yes| su["Surfactant through<br/>a thin catheter"]
  need -->|no| keep["Saturation 90–94%;<br/>caffeine"]
  vent -->|mask works| cp
  vent -->|tube, under 30 weeks| tsu["Surfactant through<br/>the tube"]
  su --> keep
  tsu --> keep
```

Point at a box to see the recommendation behind it.

Before birth, steroids for the mother up to 34 weeks help the lungs: see [labour before 34 weeks](../early-labour/).
