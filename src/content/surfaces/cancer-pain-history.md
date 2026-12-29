---
title: 'Pain with cancer: what to ask'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Each pain separately, in the person’s own words.'
  topic: Cancer
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Cancer pain' }, { name: 'Pain measurement' }]
  specialties: [Oncology, General practice, Palliative care]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [issp-cancer-pain-2020/self]
    where_: [issp-cancer-pain-2020/site]
    num: [issp-cancer-pain-2020/scale]
    when_: [issp-cancer-pain-2020/time]
    feel_: [issp-cancer-pain-2020/type]
    tissue: [issp-cancer-pain-2020/type]
    nerve: [issp-cancer-pain-2020/type]
    life_: [issp-cancer-pain-2020/life]
    mood_: [issp-cancer-pain-2020/mood]
    goal_: [issp-cancer-pain-2020/goal]
    red: none
    em: none
    meds: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pain with cancer: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Believe the person:<br/>they know the pain best"] --> where_["Show me every place.<br/>One pain, or several?"]
  where_ --> num["0 to 10: now, at worst,<br/>at rest, on moving?"]
  num --> when_["Since when? All day, in attacks,<br/>or before the next dose?"]
  when_ --> feel_{"What does it<br/>feel like?"}
  feel_ -->|"aching, sharp, cramping"| tissue["Bone, muscle,<br/>organ"]
  feel_ -->|"burning, shooting, numb"| nerve["Nerve: needs other<br/>medicines too"]
  tissue --> life_["Sleep, eating, moving:<br/>what does it stop?"]
  nerve --> life_
  life_ --> mood_["Afraid, sad, tired<br/>of it all?"]
  mood_ --> goal_["What would be a good<br/>result for you?"]
  goal_ --> red{"New back pain with weak legs<br/>or bladder trouble?"}
  red -->|yes| em["Emergency today:<br/>spinal cord"]
  red -->|no| meds["Go through the<br/>painkillers"]
  click meds "/diagrams/painkiller-history"
  click em "/diagrams/cauda-equina-warning-signs"
```

Point at a box to see the recommendation behind it.

The spinal cord question is general knowledge.
