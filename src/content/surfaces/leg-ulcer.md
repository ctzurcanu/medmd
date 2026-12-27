---
title: 'Leg ulcer'
license: za-ndoh
diagram:
  summary: 'Check the arteries before the bandage.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Leg ulcer' }, { name: 'Venous insufficiency' }]
  specialties: [Dermatology, General practice, Surgery]
  systems: [Skin, Cardiovascular system]
  stages: [Treatment]
  patients: [Adults, Older adults]
  boxes:
    start: [za-derm/l1]
    art: [za-derm/l2]
    sur: [za-derm/l4]
    comp: [za-derm/l2]
    inf: [za-derm/l3]
    abx: [za-derm/l3]
    cle: [za-derm/l1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Leg ulcer' }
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
  start["Sore on the lower leg:<br/>clean with saline"] --> art{"Foot pulses and<br/>arteries good?"}
  art -->|no| sur["No compression; surgeon<br/>for the arteries"]
  art -->|yes| comp["Compression and<br/>raised leg"]
  comp --> inf{"Red, hot skin<br/>around it?"}
  inf -->|yes| abx["Antibiotic for 7 days"]
  inf -->|no| cle["Simple dressings;<br/>no antibiotics"]
```

Point at a box to see the recommendation behind it.

For ulcers on the foot in diabetes see [diabetic foot ulcer](../diabetic-foot-ulcer/).
