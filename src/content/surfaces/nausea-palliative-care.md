---
title: 'Nausea in palliative care'
license: za-ndoh
diagram:
  summary: 'Step by step, after thinking of a blocked bowel.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Nausea' }]
  specialties: [Palliative care, General practice]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-pall/n1]
    obs: [za-pall/b1]
    surg: [za-pall/b1]
    met: [za-pall/n1]
    b2: [za-pall/n2]
    hal: [za-pall/n2]
    b3: [za-pall/n3]
    go: [za-pall/n1]
    pro: [za-pall/n3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Nausea in palliative care' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:start', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Nausea or vomiting: treat<br/>the cause, fluids"] --> obs{"Bowel obstruction<br/>possible?"}
  obs -->|yes| surg["Surgeon and palliative<br/>care team"]
  obs -->|no| met["Metoclopramide<br/>before meals"]
  met --> b2{"Better?"}
  b2 -->|yes| go["Go on"]
  b2 -->|no| hal["Haloperidol or<br/>olanzapine"]
  hal --> b3{"Better?"}
  b3 -->|yes| go
  b3 -->|no| pro["Promethazine; palliative<br/>care doctor"]
```

Point at a box to see the recommendation behind it.

Metoclopramide can harm when the bowel is fully blocked: see [bowel obstruction in cancer](../malignant-bowel-obstruction/).
