---
title: 'Bleeding in the neck after thyroid surgery'
license: cc-by-nc-4.0
diagram:
  summary: 'Recognising a haematoma and opening the wound at the bedside.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Postoperative haematoma' }]
  specialties: [Surgery, Anaesthesia, Nursing]
  systems: [Endocrine system, Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [das-thyroid-2022/obs, das-thyroid-2022/box]
    sus: [das-thyroid-2022/signs]
    go: [das-thyroid-2022/obs]
    o2: [das-thyroid-2022/o2]
    air: [das-thyroid-2022/signs]
    sen: [das-thyroid-2022/sen]
    scoop: [das-thyroid-2022/scoop]
    better: [das-thyroid-2022/tube]
    th: [das-thyroid-2022/after]
    tube: [das-thyroid-2022/tube]
    fona: [das-thyroid-2022/fona]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bleeding in the neck after thyroid surgery' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: trachea, label: Windpipe, latin: 'trachea', select: ['LOCAL:male:trachea'], view: front }
links:
  - { from: 'box:tube', to: trachea, type: shown-on-body }
  - { from: 'box:fona', to: trachea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["After thyroid surgery: checks<br/>every hour for 6 hours,<br/>emergency box at the bed"] --> sus{"Swelling, stridor, hard to<br/>swallow or breathe?"}
  sus -->|no| go["Continue checks"]
  sus -->|yes| o2["Oxygen, head up,<br/>call for help"]
  o2 --> air{"Airway in danger?"}
  air -->|no| sen["Senior surgeon<br/>at once"]
  air -->|yes| scoop["Open the wound at the bedside:<br/>skin, then muscles; pack it"]
  scoop --> better{"Better?"}
  better -->|yes| th["Back to theatre; talk with<br/>the patient afterwards"]
  better -->|no| tube["Intubation by an experienced<br/>anaesthetist, where they are"]
  tube -->|fails| fona["Front-of-neck airway,<br/>early"]
```

Point at a box to see the recommendation behind it.

See also [unexpected difficult intubation](../difficult-intubation/).
