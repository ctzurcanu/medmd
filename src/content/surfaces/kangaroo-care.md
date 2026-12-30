---
title: "Kangaroo care after birth"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "When a neonatal team can start skin contact before the baby is fully stable."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Preterm birth"}, {"name": "Low birth weight"}]
  specialties: [Neonatology, Midwifery]
  systems: [Skin, Respiratory system]
  stages: [Prevention]
  patients: [Newborns]
  boxes:
    start: [who-preterm-2022/A.1b]
    defer: [who-preterm-2022/A.1b]
    watch: [who-preterm-2022/A.1b]
    family: [who-preterm-2022/A.1a]
    mother: [who-preterm-2022/A.1a]
    other: [who-preterm-2022/A.1a]
    hold: [who-preterm-2022/A.1a]
    hours: [who-preterm-2022/A.1a]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Kangaroo care after birth" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: trachea, label: Windpipe, latin: 'trachea', select: ['LOCAL:male:trachea'], view: front }
links:
  - { from: 'box:hold', to: trachea, type: shown-on-body }
---

```mermaid
flowchart TD
  start{"In the birth facility, is the baby in shock,<br/>on mechanical ventilation or unable to<br/>breathe unaided after resuscitation?"}
  start -->|Yes| defer["Prioritise critical care and<br/>reassess readiness"]
  start -->|No| family{"Can the mother provide<br/>skin contact now?"}
  family -->|Yes| mother["Support the mother"]
  family -->|No| other["Involve another family caregiver"]
  mother --> hold["Secure the baby chest to chest<br/>and keep the airway clear"]
  other --> hold
  hold --> watch["Monitor breathing, heart rate, colour,<br/>temperature and oxygen saturation if available"]
  watch --> hours["Support breast milk feeding and aim for<br/>8–24 hours of skin contact each day"]
```

This pathway covers babies born before 37 weeks or weighing less than 2.5 kg at birth. Start as soon as possible in a monitored setting. This chart covers care in a health facility and does not replace newborn resuscitation.
