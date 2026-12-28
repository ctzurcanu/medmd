---
title: 'Taking the history of an older person'
license: us-government-work
diagram:
  summary: 'Slowly, facing them, one thing after the other.'
  topic: "Bones, joints and pain"
  anamnesis: Older people
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Geriatric assessment' }, { name: 'Aging' }]
  specialties: [Geriatrics, General practice]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Older people]
  boxes:
    start: [nia-talk-2023/form]
    hear: none
    comp: [nia-talk-2023/comp]
    why: [nia-talk-2023/open]
    else_: [nia-talk-2023/open]
    med: [nia-talk-2023/med]
    func: [nia-talk-2023/func]
    soc: [nia-talk-2023/soc]
    sens: [nia-talk-2023/sens, nia-talk-2023/comp]
    sum: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Taking the history of an older person' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Before the visit: questions in large print;<br/>bring all medicines"] --> hear["Glasses and hearing aid on, quiet<br/>room, face to face"]
  hear --> comp["To the patient: may your<br/>companion stay?"]
  comp --> why["What brings<br/>you in today?"]
  why --> else_{"Is there<br/>anything else?"}
  else_ -->|yes| why
  else_ -->|no| med["Go through the bag<br/>of medicines"]
  med --> func["Washing, dressing, shopping, money:<br/>what has become harder?"]
  func --> soc["Who is at home, who helps,<br/>meals, driving?"]
  soc --> sens["Alone: many people have trouble with bladder,<br/>falls, memory, mood, sex. And you?"]
  sens --> sum["Write down together what<br/>comes next"]
```

Point at a box to see the recommendation behind it.

Glasses, hearing aid, the room and the list at the end are general knowledge.
