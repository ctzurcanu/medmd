---
title: 'The six parts of a health history'
license: cc-by-4.0
diagram:
  summary: 'A map for the first visit.'
  topic: Emergencies and surgery
  anamnesis: How to take a history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Medical history taking' }]
  specialties: [General practice, Internal medicine]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    who: [openrn-parts-2023/who]
    a1: [openrn-parts-2023/six]
    a2: [openrn-parts-2023/six]
    a3: [openrn-parts-2023/six]
    a4: [openrn-parts-2023/six]
    a5: [openrn-parts-2023/six]
    a6: [openrn-parts-2023/six]
    again: [openrn-parts-2023/again]
    rel: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'The six parts of a health history' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  who{"Can the patient<br/>answer alone?"} -->|yes| a1
  who -->|no| rel["Ask the family or<br/>carer as well"]
  rel --> a1["1. Who are you: age, language,<br/>people at home"]
  a1 --> a2["2. Why did you<br/>come today?"]
  a2 --> a3["3. Illnesses, operations, medicines,<br/>allergies, vaccinations"]
  a3 --> a4["4. Illnesses in<br/>the family"]
  a4 --> a5["5. Daily life: food, sleep, movement,<br/>work, tobacco, alcohol, safety"]
  a5 --> a6["6. From head to toe: anything<br/>not mentioned yet?"]
  a6 --> again["Next visit: check it,<br/>do not start again"]
  click a2 "/diagrams/pqrstu-symptom-questions"
  click a3 "/diagrams/medicines-history"
  click a4 "/diagrams/family-tree-three-generations"
  click a5 "/diagrams/daily-activities-questions"
  click a6 "/diagrams/head-to-toe-questions"
```

Point at a box to see the recommendation behind it.

The examples inside each part are general knowledge.
