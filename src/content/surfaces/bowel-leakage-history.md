---
title: 'Stool leaks: how to ask'
license: us-government-work
diagram:
  summary: 'Few people say it on their own: ask.'
  topic: Digestive system
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Fecal incontinence' }]
  specialties: [Gastroenterology, General practice, Geriatrics]
  systems: [Digestive system]
  stages: [Diagnosis]
  patients: [Adults, Older people]
  boxes:
    began: [niddk-leak-2017/start]
    kind: [niddk-leak-2017/how]
    felt: [niddk-leak-2017/urge]
    urge_: [niddk-leak-2017/urge]
    unk: [niddk-leak-2017/urge]
    stool_: [niddk-leak-2017/with]
    life_: [niddk-leak-2017/life]
    diary_: [niddk-leak-2017/diary]
    open_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Stool leaks: how to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  open_["Many people lose stool sometimes.<br/>Does it happen to you?"] --> began["Since when? After a birth, operation,<br/>accident, illness?"]
  began --> kind["Solid, liquid or slime?<br/>A stain, or all of it?"]
  kind --> felt{"Do you feel<br/>it coming?"}
  felt -->|"yes, too late"| urge_["Urge: muscle weak<br/>or bowel too quick"]
  felt -->|no| unk["Unnoticed: nerves, or overflow<br/>from hard stool"]
  urge_ --> stool_["Diarrhoea, constipation,<br/>worse after some foods?"]
  unk --> stool_
  stool_ --> life_["What do you no longer do<br/>because of it?"]
  life_ --> diary_["Diary for two weeks,<br/>then examination"]
  click unk "/diagrams/bladder-and-nerve-signs"
  click stool_ "/diagrams/constipation-history"
```

Point at a box to see the recommendation behind it.

The opening sentence, the two explanations and the two weeks are general knowledge.
