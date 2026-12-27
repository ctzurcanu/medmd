---
title: 'End of life in intensive care'
license: cc-by-nc-4.0
diagram:
  summary: 'Talking early, and caring for the family.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'End of life' }]
  specialties: [Intensive care, Palliative care]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    risk: [esicm-eol-2024/early]
    pal: [esicm-eol-2024/early]
    conf: [esicm-eol-2024/fam, esicm-eol-2024/lang]
    agree: none
    again: [esicm-eol-2024/conf]
    goal: [esicm-eol-2024/early]
    after: [esicm-eol-2024/fam, esicm-eol-2024/let]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'End of life in intensive care' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Very ill in<br/>intensive care"] --> risk{"High risk<br/>of dying?"}
  risk -->|not now| start
  risk -->|yes| pal["Palliative care now, beside<br/>other treatment"]
  pal --> conf["Planned talk with the family;<br/>interpreter when needed"]
  conf --> agree{"Agreement on<br/>the goals?"}
  agree -->|no| again["Give time, talk again,<br/>offer a mediator"]
  again --> conf
  agree -->|yes| goal["Comfort first: pain, breathlessness<br/>and fear treated"]
  goal --> after["Support in grief, with<br/>written information"]
```

Point at a box to see the recommendation behind it.

Interpreter, time and mediator are general knowledge. The law on ending treatment differs between countries.
