---
title: 'What keeps bones and muscles strong?'
license: ogl-3.0
diagram:
  summary: 'Movement, food, smoke, falls.'
  topic: "Bones, joints and pain"
  anamnesis: "Habits, home, work and travel"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Musculoskeletal diseases' }, { name: 'Exercise' }]
  specialties: [General practice, Orthopaedics, Rheumatology]
  systems: [Musculoskeletal system]
  stages: [Screening, Prevention]
  patients: [Adults, Older people]
  boxes:
    mov: [ohid-msk-2022/move]
    fear: [ohid-msk-2022/move]
    str: [ohid-msk-2022/move]
    sun: [ohid-msk-2022/diet]
    smo: [ohid-msk-2022/smoke]
    fal: [ohid-msk-2022/fall]
    wrk: [ohid-msk-2022/work]
    bone: none
    one: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'What keeps bones and muscles strong?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  mov{"150 minutes of brisk<br/>movement a week?"} -->|no| fear["What holds you back?<br/>Fear that it harms? It helps"]
  mov -->|yes| str
  fear --> str["Strength on 2 days a week:<br/>stairs, weights, garden?"]
  str --> sun["Weight? Milk, greens? Little sun or<br/>darker skin: vitamin D?"]
  sun --> smo["Do you smoke? It weakens<br/>bones and worsens pain"]
  smo --> fal{"Fallen before, or a<br/>fracture from little?"}
  fal -->|yes| bone["Check bones<br/>and balance"]
  fal -->|no| wrk["Does pain limit your work,<br/>your day, your mood?"]
  bone --> wrk
  wrk --> one["Choose one change<br/>to begin with"]
  click fal "/diagrams/falls-questions"
```

Point at a box to see the recommendation behind it.

The examples, the fracture question and the last step are general knowledge.
