---
title: 'A seizure that does not stop'
license: za-ndoh
diagram:
  summary: 'What to give after 5, 10 and 30 minutes.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Status epilepticus' }]
  specialties: [Neurology, Emergency medicine]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    iv: [za-neuro/e1]
    lor: [za-neuro/e1]
    mid: [za-neuro/e1]
    s10: [za-neuro/e2]
    phe: [za-neuro/e2]
    s30: [za-neuro/e3]
    icu: [za-neuro/e3]
    cause: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A seizure that does not stop' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Seizure for 5 minutes: airway,<br/>oxygen, blood sugar"] --> iv{"Access to a vein?"}
  iv -->|yes| lor["Lorazepam 4 mg by vein,<br/>once more after 5 minutes"]
  iv -->|no| mid["Midazolam 10 mg into<br/>muscle or cheek"]
  lor --> s10{"Still going at<br/>10 minutes?"}
  mid --> s10
  s10 -->|yes| phe["Phenytoin by vein, or<br/>levetiracetam"]
  s10 -->|no| cause["Look for the cause"]
  phe --> s30{"Still going at<br/>30 minutes?"}
  s30 -->|yes| icu["Intensive care: propofol<br/>or midazolam"]
  s30 -->|no| cause
```

Point at a box to see the recommendation behind it.

In pregnancy think of [eclampsia](../eclampsia/) and give magnesium.
