---
title: 'Exclusive and continued breastfeeding'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How routine feeding changes at six months and what exclusive breastfeeding means.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Breastfeeding' }, { name: 'Infant nutrition' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Infants, Children]
  boxes:
    start: [who-nutrition-2019/1B-exclusive]
    age: [who-nutrition-2019/1B-exclusive]
    milk: [who-nutrition-2019/1B-exclusive]
    care: [who-nutrition-2019/1B-exclusive]
    food: [who-nutrition-2019/1B-continued]
    long: [who-nutrition-2019/1B-continued]
    variety: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Exclusive and continued breastfeeding' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Routine feeding for a breastfed infant"] --> age{"Under 6 months?"}
  age -->|yes| milk["Support breast milk alone"]
  milk --> care["Give prescribed medicines, drops<br/>or oral rehydration when needed"]
  age -->|no| food["At six months introduce safe<br/>complementary foods"]
  food --> long["Support continued breastfeeding<br/>to two years or beyond"]
  long --> variety(["Choose a variety of foods"])
  click variety "/diagrams/complementary-food-variety"
```

Oral rehydration solution, medicines and vitamin or mineral drops are compatible with exclusive breastfeeding. A medical need for additional feeding requires individual assessment.
