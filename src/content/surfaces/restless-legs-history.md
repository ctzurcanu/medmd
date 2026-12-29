---
title: 'Legs that will not rest at night: what to ask'
license: us-government-work
diagram:
  summary: 'Four questions, then iron and pills.'
  topic: Brain and nerves
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Restless legs syndrome' }]
  specialties: [General practice, Neurology]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    urge: [ninds-rls-2026/core]
    rest: [ninds-rls-2026/core]
    move: [ninds-rls-2026/core]
    eve: [ninds-rls-2026/core]
    often: [ninds-rls-2026/ask]
    pill: [ninds-rls-2026/med]
    cup: [ninds-rls-2026/sub]
    cond_: [ninds-rls-2026/cond]
    iron_: [ninds-rls-2026/iron]
    other: none
    all_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Legs that will not rest at night: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: tibia, label: Shin bone, latin: 'tibia', select: ['TA98BODY:A02.5.06.001'], view: front }
links:
  - { from: 'box:urge', to: tibia, type: shown-on-body }
---

```mermaid
flowchart TD
  urge{"An urge to<br/>move the legs?"} -->|no| other["Cramp, vein, joint<br/>or nerve pain?"]
  urge -->|yes| rest["Does it start when you<br/>sit or lie still?"]
  rest --> move["Is it better while<br/>you walk or stretch?"]
  move --> eve["Worse in the evening<br/>and at night?"]
  eve --> all_{"All<br/>yes?"}
  all_ -->|no| other
  all_ -->|yes| often["How many nights a week?<br/>In the family too?"]
  often --> pill["Pills for nausea, mood,<br/>allergy or sleep?"]
  pill --> cup["Coffee, alcohol,<br/>smoking?"]
  cup --> cond_["Pregnant? Kidneys, diabetes,<br/>heavy periods, blood donor?"]
  cond_ --> iron_["Measure iron<br/>stores"]
  click iron_ "/diagrams/restless-legs"
  click other "/diagrams/long-lasting-pain-history"
```

Point at a box to see the recommendation behind it.

Heavy periods, blood donation and the other leg troubles are general knowledge.
