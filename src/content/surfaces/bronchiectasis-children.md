---
title: 'Bronchiectasis in children'
license: za-ndoh
diagram:
  summary: 'Causes, flares and prevention.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Bronchiectasis' }]
  specialties: [Paediatrics, Pulmonology]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [za-kid-resp/b1]
    fl: [za-kid-resp/b2]
    ab: [za-kid-resp/b2]
    day: [za-kid-resp/b2]
    fr: [za-kid-resp/b3]
    az: [za-kid-resp/b3]
    one: [za-kid-resp/b3]
    surg: [za-kid-resp/b3]
    go: [za-kid-resp/b2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bronchiectasis in children' }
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
  start["Wet cough for months: exclude<br/>tuberculosis, refer"] --> fl{"Flare now?"}
  fl -->|yes| ab["Amoxicillin-clavulanic acid<br/>10 days"]
  fl -->|no| day["Physiotherapy and<br/>vaccines"]
  ab --> day
  day --> fr{"Frequent flares?"}
  fr -->|yes| az["Azithromycin 3 days a week<br/>for 3 months"]
  fr -->|no| go["Go on"]
  az --> one{"Severe, in<br/>one place?"}
  one -->|yes| surg["Discuss surgery"]
  one -->|no| go
```

Point at a box to see the recommendation behind it.

For adults see [bronchiectasis in adults](../bronchiectasis-adults/).
