---
title: 'Dry eye disease'
license: cc-by-nc-4.0
diagram:
  summary: 'Finding causes, artificial tears, and when to refer.'
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Dry eye disease' }]
  specialties: [Ophthalmology, Optometry, General practice]
  systems: [Sense organs]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [hk-dry-eye-2025/hist]
    red: [hk-dry-eye-2025/ref]
    ref: [hk-dry-eye-2025/ref]
    dx: [hk-dry-eye-2025/dx]
    other: none
    tear: [hk-dry-eye-2025/tear, hk-dry-eye-2025/hist]
    lid: [hk-dry-eye-2025/mgd]
    warm: [hk-dry-eye-2025/mgd]
    fu: [hk-dry-eye-2025/fu]
    cic: [hk-dry-eye-2025/ster, hk-dry-eye-2025/cic]
    keep: [hk-dry-eye-2025/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Dry eye disease' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Dry, burning or gritty eyes:<br/>ask about causes"] --> red{"Vision worse, ulcer or<br/>corneal damage?"}
  red -->|yes| ref["Refer without delay"]
  red -->|no| dx{"Break-up time or<br/>staining abnormal?"}
  dx -->|no| other["Look for<br/>another cause"]
  dx -->|yes| tear["Artificial tears; remove<br/>causes that can change"]
  tear --> lid{"Eyelid glands<br/>blocked?"}
  lid -->|yes| warm["Warm compresses and<br/>eyelid hygiene"]
  lid -->|no| fu
  warm --> fu{"Better at<br/>follow-up?"}
  fu -->|yes| keep["Continue"]
  fu -->|no| cic["Short course of steroid drops,<br/>or ciclosporin drops for longer"]
  cic -->|no control| ref
```

Point at a box to see the recommendation behind it.

An expert framework, not a graded guideline.
