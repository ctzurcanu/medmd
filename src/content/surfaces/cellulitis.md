---
title: 'Cellulitis'
license: za-ndoh
diagram:
  summary: 'Tablets, drip or surgeon.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cellulitis' }, { name: 'Erysipelas' }, { name: 'Necrotising fasciitis' }]
  specialties: [Dermatology, Emergency medicine, General practice]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-derm/c1]
    nec: [za-derm/c3]
    sur: [za-derm/c3]
    sev: [za-derm/c2]
    iv: [za-derm/c2, za-derm/c4]
    po: [za-derm/c1, za-derm/c4]
    rev: [za-derm/c1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cellulitis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: tibia, label: Shin bone, latin: 'tibia', select: ['TA98BODY:A02.5.06.001'], view: front }
links:
  - { from: 'box:start', to: tibia, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Red, hot, painful skin:<br/>lift the limb"] --> nec{"Dead skin, blood blisters, or<br/>pain far worse than it looks?"}
  nec -->|yes| sur["Surgery and antibiotics<br/>at once"]
  nec -->|no| sev{"Unwell or<br/>spreading fast?"}
  sev -->|yes| iv["Cefazolin by vein; tablets<br/>when better"]
  sev -->|no| po["Cefalexin or flucloxacillin<br/>for 5 days"]
  po --> rev["Not better: look<br/>for another cause"]
```

Point at a box to see the recommendation behind it.

See [MRSA skin infection](../mrsa-skin-infection/) for pus and resistant germs.
