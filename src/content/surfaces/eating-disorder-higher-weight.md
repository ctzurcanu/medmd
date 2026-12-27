---
title: 'Eating disorder in a larger body'
license: cc-by-4.0
diagram:
  summary: 'Often missed: ask, do not shame.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Feeding and eating disorders' }, { name: 'Obesity' }]
  specialties: [Psychiatry, General practice]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Adolescents]
  boxes:
    start: [nedc-2022/any]
    ask: [nedc-2022/stig]
    sign: [nedc-2022/any]
    no1: [nedc-2022/stig]
    med1: [nedc-2022/body]
    dang: [nedc-2022/body]
    hosp: none
    age: none
    fam: [nedc-2022/fbt]
    cbt: [nedc-2022/cbt]
    more: [nedc-2022/med]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Eating disorder in a larger body' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Asks for weight loss, or weight<br/>going up and down"] --> ask["Ask kindly about bingeing, vomiting,<br/>strict diets, fear of weight"]
  ask --> sign{"Signs of an<br/>eating disorder?"}
  sign -->|no| no1["Health goals,<br/>not only weight"]
  sign -->|yes| med1["Pulse, blood pressure, potassium,<br/>ECG, at any weight"]
  med1 --> dang{"Fainting, low potassium, fast<br/>weight loss, suicidal?"}
  dang -->|yes| hosp["Hospital"]
  dang -->|no| age{"Under 18?"}
  age -->|yes| fam["Treatment with<br/>the family"]
  age -->|no| cbt["Cognitive behavioural therapy<br/>or guided self-help"]
  cbt --> more["Not enough: add<br/>a medicine"]
```

Point at a box to see the recommendation behind it.

Do not prescribe a strict diet during treatment. That, the questions, the tests and danger signs are general knowledge.
