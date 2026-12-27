---
title: 'Epiglottitis in children'
license: za-ndoh
diagram:
  summary: 'Hands off, airway first.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Epiglottitis' }]
  specialties: [Paediatrics, Emergency medicine, Otorhinolaryngology]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [za-kid-resp/e1]
    calm: [za-kid-resp/e1]
    exp: [za-kid-resp/e1]
    tube: [za-kid-resp/e2]
    bag: [za-kid-resp/e1]
    ab: [za-kid-resp/e2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Epiglottitis in children' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: trachea, label: Windpipe, latin: 'trachea', select: ['LOCAL:male:trachea'], view: front }
links:
  - { from: 'box:start', to: trachea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["High fever, drooling, sitting<br/>forward, soft noise"] --> calm["Leave the child upright with a parent;<br/>do not look in the throat"]
  calm --> exp{"Expert in intubation<br/>here?"}
  exp -->|yes| tube["Intubate, ready for an<br/>opening in the neck"]
  exp -->|no| bag["Oxygen, bag ready,<br/>expert comes or urgent transfer"]
  bag --> tube
  tube --> ab["Cultures, then ceftriaxone<br/>7 days"]
```

Point at a box to see the recommendation behind it.

The vaccine against Haemophilus influenzae type b has made it rare (general knowledge).
