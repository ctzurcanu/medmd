---
title: 'Snake bite'
license: za-ndoh
diagram:
  summary: 'First care, and who needs antivenom.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Snake bite' }]
  specialties: [Emergency medicine, Toxicology]
  systems: [Nervous system, Blood, Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-poison/sn1]
    eye: [za-poison/eye]
    wash: [za-poison/eye]
    bad: [za-poison/sn2, za-poison/sn3]
    av: [za-poison/sn2, za-poison/sn3, za-poison/sn4]
    w: [za-poison/sn1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Snake bite' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Snake bite: keep still, clean,<br/>paracetamol, tetanus"] --> eye{"Venom in<br/>the eye?"}
  eye -->|yes| wash["Rinse 15–20 minutes;<br/>eye specialist"]
  eye -->|no| bad{"Weak or short of breath, fast<br/>spreading swelling,<br/>or bleeding?"}
  bad -->|yes| av["Antivenom for the kind of snake,<br/>with adrenaline ready"]
  bad -->|no| w["Watch for<br/>24 hours"]
  w -->|signs appear| bad
```

Point at a box to see the recommendation behind it.

Antivenoms differ from country to country; these rules are for the snakes of southern Africa. Do not cut, suck or tie off the bite: that is general knowledge, not taken from the part that was read.
