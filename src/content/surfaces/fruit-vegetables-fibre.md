---
title: 'Vegetables, fruit and fibre by age'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Daily amounts for children from age two, adolescents and adults.'
  topic: 'Metabolism and weight'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Diet quality' }]
  specialties: [General practice, Nutrition]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Children, Adults]
  boxes:
    start: [who-carbohydrate-2023/1]
    age: [who-carbohydrate-2023/2-4, who-carbohydrate-2023/3-5]
    early: [who-carbohydrate-2023/3-5]
    middle: [who-carbohydrate-2023/3-5]
    older: [who-carbohydrate-2023/2-4, who-carbohydrate-2023/3-5]
    food: [who-carbohydrate-2023/1, who-carbohydrate-2023/2-4, who-carbohydrate-2023/3-5]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Vegetables, fruit and fibre by age' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["From age 2, favour whole grains,<br/>vegetables, fruit and pulses"] --> age{"Age?"}
  age -->|2–5 years| early["At least 250 g vegetables and fruit<br/>and 15 g fibre daily"]
  age -->|6–9 years| middle["At least 350 g vegetables and fruit<br/>and 21 g fibre daily"]
  age -->|10 years or older| older["At least 400 g vegetables and fruit<br/>and 25 g fibre daily"]
  early --> food(["Count fibre naturally present in food"])
  middle --> food
  older --> food
```

Each produce target combines vegetables and fruit. The fibre target is separate. WHO grades the adult amounts as strong recommendations and the paediatric amounts as conditional.
