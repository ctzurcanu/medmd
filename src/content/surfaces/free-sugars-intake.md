---
title: 'Reducing free sugars in food and drinks'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How to apply the recommended limit and the optional lower target for adults and children.'
  topic: 'Metabolism and weight'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Diet quality' }, { name: 'Dental caries' }]
  specialties: [General practice, Nutrition]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Children, Adults]
  boxes:
    start: [who-nutrition-2019/IA-sugars, who-nutrition-2019/IA-drinks]
    share: [who-nutrition-2019/IA-sugars]
    first: [who-nutrition-2019/IA-sugars, who-nutrition-2019/IA-drinks]
    second: [who-nutrition-2019/IA-sugars]
    lower: [who-nutrition-2019/IA-sugars]
    maintain: [who-nutrition-2019/IA-sugars]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Reducing free sugars in food and drinks' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Estimate energy from free sugars<br/>in food and sweetened drinks"] --> share{"At least 10% of<br/>total energy?"}
  share -->|yes| first["Reduce below 10%<br/>Review sugary drinks and foods"]
  share -->|no| second{"Already below 5%?"}
  first --> second
  second -->|no| lower(["Consider a further reduction<br/>to below 5%"])
  second -->|yes| maintain(["Maintain the lower intake"])
```

Count free sugars in drinks as part of the same daily limit. The percentages refer to energy, not food weight. For ages 6–23 months use [complementary feeding guidance](../complementary-food-drinks/).
