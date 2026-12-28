---
title: 'The whole picture of an older person'
license: cc-by-4.0
diagram:
  summary: 'Comprehensive geriatric assessment: body, daily life, mind, people.'
  topic: "Bones, joints and pain"
  anamnesis: Older people
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Geriatric assessment' }, { name: 'Frailty' }]
  specialties: [Geriatrics]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Older people]
  boxes:
    start: [it-cga-2024/def, it-cga-2024/hosp, it-cga-2024/del]
    body: [it-cga-2024/dom]
    life: [it-cga-2024/dom]
    mind: [it-cga-2024/dom]
    soc: [it-cga-2024/dom]
    wish: none
    out_: [it-cga-2024/mpi]
    plan: [it-cga-2024/def]
    again: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'The whole picture of an older person' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Older, several illnesses, frail,<br/>in hospital or before surgery"] --> body["Body: illnesses, medicines, weight,<br/>eyes, ears, falls, bladder, pain"]
  body --> life["Daily life: washing, dressing, toilet;<br/>shopping, money, telephone"]
  life --> mind["Mind: memory,<br/>mood, sleep"]
  mind --> soc["People: alone, who helps, tired carer,<br/>home, money"]
  soc --> wish["What matters most to you?<br/>What would you not want?"]
  wish --> out_["Put it together: a score<br/>for the outlook"]
  out_ --> plan["One plan by doctor, nurse,<br/>physiotherapist, social worker"]
  plan --> again["Repeat when<br/>something changes"]
```

Point at a box to see the recommendation behind it.

The items under each area, the wishes and the repetition are general knowledge.
