---
title: 'Preventing pressure ulcers at home'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'For families who care for someone in bed.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Pressure ulcer' }]
  specialties: [Palliative care, Geriatrics]
  systems: [Skin]
  stages: [Prevention]
  patients: [Older people, Adults]
  boxes:
    start: [ipc-ulcer-2022/look]
    red: [ipc-ulcer-2022/red, ipc-ulcer-2022/look]
    free: [ipc-ulcer-2022/red]
    turn: [ipc-ulcer-2022/turn, ipc-ulcer-2022/side]
    skin: [ipc-ulcer-2022/dry, ipc-ulcer-2022/rub, ipc-ulcer-2022/heat]
    mat: [ipc-ulcer-2022/mat]
    food: [ipc-ulcer-2022/food]
    open: none
    nurse: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventing pressure ulcers at home' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: sacrum, label: Sacrum, latin: 'os sacrum', select: ['ZA:Sacrum'], view: back }
      - { id: hip, label: Hip bone, latin: 'os coxae', select: ['TA98BODY:A02.5.01.001'], view: front }
links:
  - { from: 'box:start', to: sacrum, type: shown-on-body }
  - { from: 'box:start', to: hip, type: shown-on-body }
---

```mermaid
flowchart TD
  start["In bed or chair most of the day: look at tail bone,<br/>heels, hips twice a day"] --> red{"Red patch that stays<br/>red when pressed?"}
  red -->|yes| free["Keep all weight off it<br/>until it is gone"]
  red -->|no| turn["Turn every 2 hours by day, 4–6 at night;<br/>30° to the side, heels free"]
  free --> turn
  turn --> skin["Clean, dry, cream; no rubbing,<br/>no hot water bottle"]
  skin --> mat["Air mattress"]
  mat --> food["Enough food and<br/>protein, drinks"]
  food --> open{"Skin open, black,<br/>smells, fever?"}
  open -->|yes| nurse["Nurse or doctor<br/>today"]
  open -->|no| turn
```

Point at a box to see the recommendation behind it.

The press test, heels and the last question are general knowledge. Near the end of life comfort decides how often to turn.
