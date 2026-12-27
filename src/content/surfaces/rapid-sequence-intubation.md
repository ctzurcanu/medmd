---
title: 'Intubation with a full stomach'
license: za-ndoh
diagram:
  summary: 'Which medicines for a rapid sequence.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Rapid sequence induction' }]
  specialties: [Anaesthesia, Emergency medicine, Intensive care]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-ana/r1]
    dif: [za-ana/r4]
    sen: [za-ana/r4]
    cir: [za-ana/r2]
    ket: [za-ana/r2]
    pro: [za-ana/r2]
    sux: [za-ana/r3]
    s: [za-ana/r3]
    roc: [za-ana/r3]
    tube: [za-ana/r1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Intubation with a full stomach' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: trachea, label: Windpipe, latin: 'trachea', select: ['LOCAL:male:trachea'], view: front }
links:
  - { from: 'box:tube', to: trachea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Full stomach: oxygen,<br/>suction, plan"] --> dif{"Difficult intubation<br/>expected?"}
  dif -->|yes| sen["No muscle relaxant:<br/>call an expert"]
  dif -->|no| cir{"Circulation<br/>unstable?"}
  cir -->|yes| ket["Ketamine or<br/>etomidate"]
  cir -->|no| pro["Propofol"]
  ket --> sux{"Risk of high potassium or<br/>malignant hyperthermia?"}
  pro --> sux
  sux -->|no| s["Suxamethonium"]
  sux -->|yes| roc["Rocuronium"]
  s --> tube["Intubate without<br/>mask ventilation"]
  roc --> tube
```

Point at a box to see the recommendation behind it.

Risk of high potassium: for example days after burns, crush injury or paralysis (general knowledge). See [difficult intubation](../difficult-intubation/).
