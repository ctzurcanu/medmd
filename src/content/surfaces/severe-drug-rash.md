---
title: 'Severe rash from a medicine'
license: za-ndoh
diagram:
  summary: 'Stop the medicine, protect skin and eyes.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Stevens-Johnson syndrome' }, { name: 'Toxic epidermal necrolysis' }, { name: 'Erythema multiforme' }]
  specialties: [Dermatology, Emergency medicine]
  systems: [Skin, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-derm/d1]
    bl: [za-derm/d2]
    care: [za-derm/d2, za-derm/d3]
    tar: [za-derm/d4]
    em: [za-derm/d4]
    oth: [za-derm/d1]
    never: [za-derm/d1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Severe rash from a medicine' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:care', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Rash after a new medicine:<br/>stop all suspects"] --> bl{"Skin blisters or peels, sores in<br/>mouth or eyes?"}
  bl -->|yes| care["High care: fluids, wound and eye care;<br/>no steroids"]
  bl -->|no| tar{"Target spots on<br/>palms and soles?"}
  tar -->|yes| em["Erythema multiforme:<br/>heals by itself"]
  tar -->|no| oth["Milder drug rash:<br/>watch"]
  care --> never["Never the same medicine again<br/>without a specialist"]
```

Point at a box to see the recommendation behind it.

Common causes are sulfonamides, nevirapine, some epilepsy medicines and allopurinol.
