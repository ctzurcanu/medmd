---
title: 'A woman new in the country: what to ask'
license: ogl-3.0
diagram:
  summary: 'Alone, with a woman as interpreter.'
  topic: Metabolism and weight
  anamnesis: Sexual and reproductive history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Women’s health' }, { name: 'Emigrants and immigrants' }]
  specialties: [General practice, Gynaecology, Obstetrics]
  systems: [Reproductive system, Whole body]
  stages: [Screening]
  patients: [Women]
  boxes:
    start: [ohid-women-2021/space]
    preg_: [ohid-women-2021/preg]
    mat: [ohid-women-2021/preg]
    viol_: [ohid-women-2021/viol]
    help_: [ohid-women-2021/viol]
    fam: [ohid-women-2021/fp]
    inf_: [ohid-women-2021/inf]
    scr_: [ohid-women-2021/scr]
    back: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A woman new in the country: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Private room, trained woman<br/>interpreter, no relatives"] --> preg_{"Pregnant, or<br/>could be?"}
  preg_ -->|yes| mat["Maternity care now, whatever<br/>her papers or money"]
  preg_ -->|no| fam["May we talk about<br/>family planning?"]
  mat --> viol_
  fam --> viol_{"Are you safe? Has anyone hurt you,<br/>cut you, or forced you?"}
  viol_ -->|yes| help_["Safety, medical care,<br/>specialised help"]
  viol_ -->|"no, or not today"| inf_
  help_ --> inf_["Tests by country and history: HIV, syphilis,<br/>hepatitis B, Chagas disease"]
  inf_ --> scr_["Ever a smear test or<br/>mammogram? Explain"]
  scr_ --> back["Come again; trust<br/>takes time"]
  click help_ "/diagrams/sexual-violence-history"
  click start "/diagrams/new-arrival-history"
```

Point at a box to see the recommendation behind it.

For the United Kingdom. The wording, HIV, syphilis and hepatitis B by name, and the last box are general knowledge.
