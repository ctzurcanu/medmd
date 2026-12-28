---
title: 'From head to toe: the last round'
license: cc-by-4.0
diagram:
  summary: 'To find what nobody mentioned.'
  topic: Emergencies and surgery
  anamnesis: How to take a history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Medical history taking' }]
  specialties: [General practice, Internal medicine]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    nerv: [openrn-systems-2023/sys]
    hrt: [openrn-systems-2023/sys]
    br: [openrn-systems-2023/sys]
    gut: [openrn-systems-2023/sys]
    ur: [openrn-systems-2023/sys]
    mus: [openrn-systems-2023/sys]
    found: [openrn-systems-2023/foc]
    start: none
    gen: none
    sex: none
    more_: none
    done_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'From head to toe: the last round' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["One last round, quickly:<br/>yes or no is enough"] --> gen["Fever, weight, sleep,<br/>tiredness?"]
  gen --> nerv["Headache, dizzy, numb, fits,<br/>sight, hearing?"]
  nerv --> hrt["Chest pain, palpitations,<br/>swollen legs?"]
  hrt --> br["Cough, wheeze,<br/>breathless?"]
  br --> gut["Swallowing, belly pain,<br/>stool, blood?"]
  gut --> ur["Urine: burning, often,<br/>blood, leaking?"]
  ur --> mus["Joints, back, muscles,<br/>skin?"]
  mus --> sex["Periods, pregnancy,<br/>sex life?"]
  sex --> found{"Any<br/>yes?"}
  found -->|yes| more_["Ask more<br/>about that one"]
  found -->|no| done_["Anything else you<br/>want to tell me?"]
  more_ --> done_
  click hrt "/diagrams/chest-pain-history"
  click br "/diagrams/breathlessness-history"
  click nerv "/diagrams/headache-history"
  click more_ "/diagrams/pqrstu-symptom-questions"
```

Point at a box to see the recommendation behind it.

Only the order of the systems comes from the source; the questions in the boxes are general knowledge.
