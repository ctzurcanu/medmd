---
title: 'What can you still do alone?'
license: cc-by-4.0
diagram:
  summary: 'First the basics, then money, food and medicines.'
  topic: Emergencies and surgery
  anamnesis: Older people
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Activities of daily living' }, { name: 'Aged' }]
  specialties: [Geriatrics, General practice]
  systems: [Whole body]
  stages: [Diagnosis, Screening]
  patients: [Older people, Adults]
  boxes:
    start: [openrn-adl-2023/open]
    bas: [openrn-adl-2023/adl]
    need: [openrn-adl-2023/adl]
    inst: [openrn-adl-2023/iadl]
    need2: [openrn-adl-2023/iadl]
    risk_: [openrn-adl-2023/risk]
    safe: [openrn-adl-2023/abuse]
    rep: [openrn-adl-2023/abuse]
    who_: none
    why: none
    plan_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'What can you still do alone?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["I ask everyone how<br/>they manage the day"] --> bas["Washing, dressing, toilet,<br/>eating, walking: alone?"]
  bas --> need{"Help needed with<br/>one of them?"}
  need -->|yes| who_["Who helps, how often?<br/>Since when?"]
  need -->|no| inst
  who_ --> inst["Shopping, cooking, money, medicines,<br/>phone, bus or car: alone?"]
  inst --> need2{"Something new<br/>that fails?"}
  need2 -->|yes| why["Why: strength, sight,<br/>memory, mood?"]
  need2 -->|no| risk_
  why --> risk_["Falls, sleeping tablets,<br/>dangers at home?"]
  risk_ --> safe{"Neglected, hurt,<br/>money taken?"}
  safe -->|yes| rep["Protect and report,<br/>by the local rules"]
  safe -->|no| plan_["Arrange aids, home<br/>help, a new check"]
  click why "/diagrams/geriatric-assessment"
```

Point at a box to see the recommendation behind it.

Asking for the reason, shopping and phone, money taken and the last step are general knowledge.
