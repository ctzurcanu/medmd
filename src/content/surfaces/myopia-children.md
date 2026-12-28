---
title: 'Short-sighted children'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Glasses, daylight and slowing it down.'
  topic: "Eyes, ears, nose and teeth"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Myopia' }]
  specialties: [Ophthalmology]
  systems: [Sense organs]
  stages: [Prevention, Diagnosis, Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: [in-myopia-2023/screen]
    cyc: [in-myopia-2023/cyc]
    gl: [in-myopia-2023/opt]
    day: [in-myopia-2023/out]
    fast: [in-myopia-2023/prog]
    slow: [in-myopia-2023/atr, in-myopia-2023/opt]
    same: [in-myopia-2023/screen]
    again: [in-myopia-2023/prog]
    high: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Short-sighted children' }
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
  start["Sits close, squints at the board;<br/>school test"] --> cyc["Eye test with drops that<br/>widen the pupil"]
  cyc --> gl["Full glasses,<br/>worn all day"]
  gl --> day["Outdoors about 2 hours a day;<br/>breaks from near work"]
  day --> fast{"More than 0.5 dioptre<br/>worse in a year?"}
  fast -->|no| same["Check every<br/>6–12 months"]
  fast -->|yes| slow["Low-dose atropine drops, or<br/>special glasses or lenses"]
  slow --> again["Check every 6 months;<br/>treat about 2 years or longer"]
  again --> high["Strongly short-sighted: flashes, floaters or<br/>a curtain need an eye doctor today"]
```

Point at a box to see the recommendation behind it.

The 2 hours, full glasses, times of checks and warning signs are general knowledge.
