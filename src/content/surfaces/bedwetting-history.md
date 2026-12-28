---
title: 'Wets the bed: what to ask'
license: us-government-work
diagram:
  summary: 'Nobody''s fault: night, day, stools, drinks.'
  topic: Kidneys and urinary tract
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Enuresis' }]
  specialties: [Paediatrics, General practice]
  systems: [Urinary system]
  stages: [Diagnosis]
  patients: [Children]
  boxes:
    start: [niddk-bedwet-2017/when]
    new: [niddk-bedwet-2017/when]
    look: [niddk-bedwet-2017/ur]
    day: [niddk-bedwet-2017/when]
    dayp: [niddk-bedwet-2017/dia]
    st: [niddk-bedwet-2017/stool]
    con: [niddk-bedwet-2017/stool]
    fam: [niddk-bedwet-2017/fam]
    age: none
    calm: none
    help: [niddk-bedwet-2017/dia]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Wets the bed: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:dayp', to: bladder, type: shown-on-body }
  - { from: 'box:help', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["How many nights a week?<br/>Ever dry for 6 months?"] --> new{"Dry before, now<br/>wet again?"}
  new -->|yes| look["Thirst, weight loss, burning, worries?<br/>Urine test today"]
  new -->|no| day{"Wet by day,<br/>urgent, dribbling?"}
  day -->|yes| dayp["Bladder diary, urine test,<br/>children's doctor"]
  day -->|no| st{"Hard or rare stools,<br/>stains in the pants?"}
  st -->|yes| con["Treat the constipation<br/>first"]
  st -->|no| fam["Parents wet as children? Deep sleep,<br/>snoring, drinks in the evening?"]
  fam --> age{"5 or older, and<br/>bothered by it?"}
  age -->|no| calm["No blame,<br/>wait"]
  age -->|yes| help["Diary, drinks in the morning,<br/>alarm or medicine"]
```

Point at a box to see the recommendation behind it.

The 6 months, the signs of diabetes, snoring, the age and the treatment are general knowledge.
