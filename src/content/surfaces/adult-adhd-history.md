---
title: 'ADHD in adults: the history'
license: cc-by-4.0
diagram:
  summary: 'It did not begin last year.'
  topic: Mental health and substance use
  anamnesis: Mental health questions
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Attention deficit disorder with hyperactivity' }]
  specialties: [Psychiatry, General practice]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    child: [ukaan-aqas-2024/when]
    new_: [ukaan-aqas-2024/when]
    now_: [ukaan-aqas-2024/where]
    ex: [ukaan-aqas-2024/int]
    life_: [ukaan-aqas-2024/life]
    mim_: [ukaan-aqas-2024/mim]
    sub_: [ukaan-aqas-2024/sub]
    body_: [ukaan-aqas-2024/body]
    hrt: [ukaan-aqas-2024/heart]
    start: none
    trait: none
    dec: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'ADHD in adults: the history' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Forgets, loses things, restless,<br/>never finishes"] --> child{"Already as a child,<br/>and ever since?"}
  child -->|no| new_["Look for another cause: mood,<br/>sleep, thyroid, substances"]
  child -->|yes| now_{"Trouble in two areas:<br/>work, study, home, friends?"}
  now_ -->|no| trait["A trait, perhaps<br/>not a disorder"]
  now_ -->|yes| ex["Go through the 18 signs, then and<br/>now: give me an example"]
  ex --> life_["School reports, jobs, relationships;<br/>ask a parent or partner too"]
  life_ --> mim_["Anxiety, depression, bipolar,<br/>trauma, autism, tics?"]
  mim_ --> sub_["Alcohol, cannabis,<br/>stimulants?"]
  sub_ --> body_["Sleep, fits,<br/>head injury?"]
  body_ --> hrt["Heart trouble, fainting, sudden death<br/>in the family? Blood pressure, pulse"]
  hrt --> dec["Specialist decides with<br/>all of it together"]
  click new_ "/diagrams/depression-adults-screening"
```

Point at a box to see the recommendation behind it.

Thyroid as an example, the word “trait” and who decides are general knowledge.
