---
title: 'Raised liver tests or fatty liver: what to ask'
license: us-government-work
diagram:
  summary: 'Sugar, weight, alcohol, medicines, contacts.'
  topic: Digestive system
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Fatty liver' }, { name: 'Liver diseases' }]
  specialties: [Gastroenterology, General practice]
  systems: [Digestive system, Endocrine system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    alc_: [niddk-nafld-2021/alc]
    sug: [niddk-nafld-2021/cond]
    food_: [niddk-nafld-2021/food]
    bad: [niddk-nafld-2021/exam]
    fib: [niddk-nafld-2021/test]
    start: none
    pills: none
    virus: none
    em: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Raised liver tests or fatty liver: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Raised liver test,<br/>often no symptoms"] --> alc_["Alcohol: how much<br/>in a normal week?"]
  alc_ --> sug["Diabetes, high fats,<br/>high pressure, weight?"]
  sug --> food_["Sweet drinks, sugar;<br/>how much do you move?"]
  food_ --> pills["Medicines, paracetamol, herbs,<br/>body-building products?"]
  pills --> virus["Transfusion, needles, tattoos, birth abroad,<br/>partner or family with hepatitis?"]
  virus --> bad{"Yellow eyes, swollen belly,<br/>confusion, black stool?"}
  bad -->|yes| em["Hospital<br/>today"]
  bad -->|no| fib["Work out the fibrosis<br/>score; scan"]
  click alc_ "/diagrams/alcohol-history"
  click virus "/diagrams/hepatitis-b-risk-questions"
  click fib "/diagrams/fatty-liver-fibrosis-check"
```

Point at a box to see the recommendation behind it.

The questions on medicines and virus contacts, and same-day care, are general knowledge.
