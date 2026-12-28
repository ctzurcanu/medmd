---
title: 'Trouble with erection: what to ask'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Often the first sign of trouble with the arteries.'
  topic: Kidneys and urinary tract
  anamnesis: Sexual and reproductive history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Erectile dysfunction' }]
  specialties: [Urology, General practice]
  systems: [Reproductive system, Cardiovascular system]
  stages: [Diagnosis]
  patients: [Men]
  boxes:
    start: [smj-ed-2024/ask]
    mean: [smj-ed-2024/mean]
    oth: [smj-ed-2024/mean]
    sit: [smj-ed-2024/sit, smj-ed-2024/iief]
    morn: [smj-ed-2024/noc]
    psy: [smj-ed-2024/psy]
    body: [smj-ed-2024/drug]
    horm: [smj-ed-2024/hypo]
    cv: [smj-ed-2024/cv]
    fit: [smj-ed-2024/fit]
    card: [smj-ed-2024/fit]
    treat: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Trouble with erection: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Many men have this;<br/>how is it with you?"] --> mean{"What is it<br/>exactly?"}
  mean -->|"desire, early climax, pain of the partner"| oth["Another problem:<br/>other questions"]
  mean -->|erection| sit["Since when, sudden or slow, always<br/>or only sometimes?"]
  sit --> morn{"Erections in the<br/>morning or alone?"}
  morn -->|yes| psy["More likely the mind: stress,<br/>couple, low mood"]
  morn -->|no| body["Body: diabetes, smoking, operations,<br/>medicines, alcohol"]
  body --> horm["Tired, no desire?<br/>Morning testosterone"]
  psy --> cv["Everyone: blood pressure,<br/>sugar, cholesterol"]
  horm --> cv
  cv --> fit{"Chest pain, or breathless<br/>on two flights of stairs?"}
  fit -->|yes| card["Heart doctor before<br/>sex and tablets"]
  fit -->|no| treat["Treatment is possible;<br/>never with nitrates"]
```

Point at a box to see the recommendation behind it.

Two flights of stairs and nitrates are general knowledge.
