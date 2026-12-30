---
title: 'Snacks and drinks at 6–23 months'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Which foods to avoid and how to distinguish pure juice from a sweetened drink.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Infant nutrition' }, { name: 'Complementary feeding' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Digestive system]
  stages: [Prevention]
  patients: [Infants, Children]
  boxes:
    start: [who-complementary-2023/Scope]
    sweetener: [who-complementary-2023/5c]
    avoid: [who-complementary-2023/5c]
    kind: [who-complementary-2023/5a, who-complementary-2023/5b]
    high: [who-complementary-2023/5a]
    avoidFood: [who-complementary-2023/5a]
    added: [who-complementary-2023/5b]
    avoidDrink: [who-complementary-2023/5b]
    juice: [who-complementary-2023/5d]
    limit: [who-complementary-2023/5d]
    review: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Snacks and drinks at 6–23 months' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Food or drink for a child<br/>aged 6–23 months"] --> sweetener{"Contains a non-sugar<br/>sweetener?"}
  sweetener -->|yes| avoid(["Avoid the product"])
  sweetener -->|no| kind{"Food or drink?"}
  kind -->|food| high{"High in sugar,<br/>salt or trans fat?"}
  high -->|yes| avoidFood(["Avoid this food"])
  kind -->|drink| added{"Added sugar?"}
  added -->|yes| avoidDrink(["Avoid this drink"])
  added -->|no| juice{"100% fruit juice?"}
  juice -->|yes| limit(["Limit juice"])
  juice -->|no| review(["Review the rest of the diet"])
  high -->|no| review
  click review "/diagrams/complementary-food-variety"
```

These checks cover WHO recommendation 5. Passing them alone does not establish that a product is suitable or safe for an infant.

This guide covers routine feeding. It excludes preterm or low-birth-weight infants, children with disabilities, children in emergencies and those with or recovering from acute malnutrition or serious illness.
