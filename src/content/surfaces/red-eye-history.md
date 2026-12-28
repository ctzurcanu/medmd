---
title: 'Red eye: what to ask, also by phone'
license: cc-by-nc-4.0
diagram:
  summary: 'Pain, sight, light, lenses.'
  topic: Skin and allergy
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Conjunctivitis' }, { name: 'Eye diseases' }]
  specialties: [General practice, Ophthalmology]
  systems: [Sense organs]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    pain_: [red-eye-2021/red, red-eye-2021/pain]
    sight: [red-eye-2021/red]
    lens_: [red-eye-2021/lens, red-eye-2021/red]
    rash: [red-eye-2021/shin]
    side_: [red-eye-2021/side]
    dis_: [red-eye-2021/dis]
    back_: [red-eye-2021/back]
    start: none
    ref: none
    conj: none
    look: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Red eye: what to ask, also by phone' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Red eye"] --> pain_{"Strong pain, or<br/>light hurts?"}
  pain_ -->|yes| ref["Eye doctor<br/>today"]
  pain_ -->|no| sight{"Sees worse, or<br/>double?"}
  sight -->|yes| ref
  sight -->|no| lens_{"Contact lens, injury,<br/>eye operation?"}
  lens_ -->|yes| ref
  lens_ -->|no| rash{"Blisters on forehead or nose?<br/>Fever, swollen lids?"}
  rash -->|yes| ref
  rash -->|no| dis_["Water, pus or itching? Does<br/>someone else have it?"]
  dis_ --> side_{"Both<br/>eyes?"}
  side_ -->|yes| conj["Likely conjunctivitis:<br/>clean, wash hands"]
  side_ -->|only one| look["Look again for<br/>the dangers above"]
  conj --> back_["Not better in a few days,<br/>or worse: come"]
  look --> back_
  click conj "/diagrams/red-eye"
```

Point at a box to see the recommendation behind it.

Someone else with it, swollen lids, washing hands and “a few days” are general knowledge.
