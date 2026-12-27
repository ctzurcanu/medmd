---
title: 'Sudden swelling of face or tongue'
license: za-ndoh
diagram:
  summary: 'Allergic, from a medicine, or part of anaphylaxis.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Angioedema' }]
  specialties: [Emergency medicine, Allergology]
  systems: [Immune system, Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-emerg/ae1]
    an: [za-emerg/an1]
    ana: [za-emerg/an1]
    air: [za-emerg/ae1]
    sec: [za-emerg/ae1]
    mild: [za-emerg/ae2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sudden swelling of face or tongue' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: trachea, label: Windpipe, latin: 'trachea', select: ['LOCAL:male:trachea'], view: front }
links:
  - { from: 'box:air', to: trachea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Swelling of face,<br/>lips or tongue"] --> an{"Part of<br/>anaphylaxis?"}
  an -->|yes| ana["Adrenaline"]
  an -->|no| air{"Airway in danger, or<br/>ACE inhibitor?"}
  air -->|yes| sec["Stop the medicine; secure the<br/>airway early; plasma"]
  air -->|no| mild["Antihistamine,<br/>hydrocortisone"]
```

Point at a box to see the recommendation behind it.

See [anaphylaxis](../anaphylaxis/). Swelling from an ACE inhibitor does not respond well to allergy medicines.
