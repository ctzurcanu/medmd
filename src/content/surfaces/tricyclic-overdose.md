---
title: 'Overdose of a tricyclic antidepressant'
license: za-ndoh
diagram:
  summary: 'The ECG shows the danger.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Tricyclic antidepressant poisoning' }]
  specialties: [Emergency medicine, Toxicology]
  systems: [Cardiovascular system, Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-poison/tc1]
    ecg: [za-poison/tc2]
    bic: [za-poison/tc2]
    sz: [za-poison/tc3]
    bz: [za-poison/tc3]
    w: [za-poison/tc1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Overdose of a tricyclic antidepressant' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:ecg', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Tricyclic overdose:<br/>ECG"] --> ecg{"QRS over 100 ms, abnormal rhythm<br/>or low blood pressure?"}
  ecg -->|yes| bic["Sodium bicarbonate by vein,<br/>pH 7.45–7.55"]
  ecg -->|no| w["Monitor the heart"]
  bic --> sz{"Seizure?"}
  w --> sz
  sz -->|yes| bz["Benzodiazepine and bicarbonate;<br/>no phenytoin"]
```

Point at a box to see the recommendation behind it.

Flumazenil is not given, because it can bring on seizures.
