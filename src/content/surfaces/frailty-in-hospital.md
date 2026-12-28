---
title: 'Frail older person in hospital'
license: cc-by-4.0
diagram:
  summary: 'Muscles are lost in days: move and eat.'
  topic: "Bones, joints and pain"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Frailty' }, { name: 'Sarcopenia' }]
  specialties: [Geriatrics, Rehabilitation]
  systems: [Musculoskeletal system]
  stages: [Screening, Treatment]
  patients: [Older people]
  boxes:
    start: [anzssfr-2022/scr]
    frail: [anzssfr-2022/scr]
    usual: none
    rev: none
    musc: [anzssfr-2022/sarc, anzssfr-2022/calf]
    ex: [anzssfr-2022/ex]
    eat: [anzssfr-2022/prot, anzssfr-2022/eat]
    drug: [anzssfr-2022/drug]
    home: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Frail older person in hospital' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["70 or older, admitted<br/>to hospital"] --> frail{"Clinical Frailty Scale<br/>5 or more?"}
  frail -->|no| usual["Keep moving<br/>every day"]
  frail -->|yes| rev["Look at everything: medicines, memory,<br/>falls, mood, eyes, home"]
  rev --> musc["Muscles: strength of the hand, stand up<br/>5 times, size of the calf"]
  musc --> ex["Out of bed the first day;<br/>strength training"]
  musc --> eat["Protein 1.2–1.5 g/kg,<br/>help with meals"]
  ex --> drug["No tablets<br/>for muscles"]
  eat --> drug
  drug --> home["Go on at home: training<br/>for 3 months, food, visits"]
```

Point at a box to see the recommendation behind it.

The limit of 5, the wide assessment and the time at home are general knowledge.
