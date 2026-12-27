---
title: 'Eclampsia'
license: za-ndoh
diagram:
  summary: 'Magnesium, and the checks that keep it safe.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Eclampsia' }, { name: 'Pre-eclampsia' }]
  specialties: [Obstetrics, Emergency medicine]
  systems: [Nervous system, Reproductive system]
  stages: [Treatment]
  patients: [Pregnant women]
  boxes:
    start: [za-obs/e1]
    mg: [za-obs/e1]
    go: [za-obs/e2]
    ag: [za-obs/e3]
    two: [za-obs/e3]
    safe: [za-obs/e4]
    stop: [za-obs/e4]
    birth: [za-obs/e2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Eclampsia' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
  - { from: 'box:birth', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Seizure after 20 weeks or in the week<br/>after birth: left side, oxygen"] --> mg["Magnesium sulfate 4 g by vein<br/>over 20 minutes"]
  mg --> go["Then 1 g an hour, or 5 g into<br/>muscle every 4 hours"]
  go --> ag{"Another seizure?"}
  ag -->|yes| two["2 g more"]
  ag -->|no| safe{"Knee reflexes, urine and<br/>breathing good?"}
  two --> safe
  safe -->|no| stop["Stop; calcium gluconate<br/>if breathing is weak"]
  safe -->|yes| birth["Go on until 24 hours after<br/>birth or last seizure"]
```

Point at a box to see the recommendation behind it.

Lower the blood pressure too: see [severe high blood pressure in pregnancy](../severe-hypertension-pregnancy/). When the mother is stable the baby is delivered.
