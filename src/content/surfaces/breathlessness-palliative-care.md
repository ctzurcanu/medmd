---
title: 'Breathlessness in palliative care'
license: za-ndoh
diagram:
  summary: 'Simple means first, then a little morphine.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Dyspnoea' }]
  specialties: [Palliative care, Pulmonology]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-pall/d1]
    low: [za-pall/d1]
    ox: [za-pall/d1]
    fan: [za-pall/d1]
    bet: [za-pall/d1]
    go: [za-pall/d1]
    kid: [za-pall/d2]
    m1: [za-pall/d2]
    m2: [za-pall/d2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Breathlessness in palliative care' }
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
  start["Breathlessness in advanced<br/>illness: treat the cause"] --> low{"Low oxygen?"}
  low -->|yes| ox["Oxygen"]
  low -->|no| fan["Fan, position,<br/>breathing techniques"]
  ox --> fan
  fan --> bet{"Better?"}
  bet -->|yes| go["Go on"]
  bet -->|no| kid{"Kidney failure?"}
  kid -->|no| m1["Morphine 2.5–5 mg<br/>by mouth"]
  kid -->|yes| m2["Morphine 1–2 mg,<br/>watch closely"]
```

Point at a box to see the recommendation behind it.

Morphine can be repeated every 4 hours and raised slowly. Add a laxative.
