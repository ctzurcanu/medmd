---
title: 'Heart attack or unstable angina without ST elevation'
license: za-ndoh
diagram:
  summary: 'Medicines first, then the risk score.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Myocardial infarction' }, { name: 'Unstable angina' }]
  specialties: [Cardiology, Emergency medicine]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-cardio/ns1]
    rx: [za-cardio/ns1]
    risk: [za-cardio/ns2]
    ref: [za-cardio/ns2]
    test: [za-cardio/an3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Heart attack or unstable angina without ST elevation' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Chest pain at rest,<br/>no ST elevation"] --> rx["Aspirin, clopidogrel, enoxaparin,<br/>nitrate, beta-blocker, statin"]
  rx --> risk{"Raised troponin or<br/>high risk score?"}
  risk -->|yes| ref["Cardiology"]
  risk -->|no| test["Further tests; treat as<br/>angina if confirmed"]
```

Point at a box to see the recommendation behind it.

The scores are TIMI and GRACE. See [stable angina](../stable-angina/).
