---
title: 'Protecting children from harmful food marketing'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How a public health team can check the reach of restrictions across ages, products and media.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Child nutrition' }, { name: 'Obesity' }]
  specialties: [Nutrition, Public health]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Children, Adolescents]
  boxes:
    start: [who-food-marketing-2023/4-children]
    required: [who-food-marketing-2023/4-policy]
    extend: [who-food-marketing-2023/4-policy, who-food-marketing-2023/4-children]
    products: [who-food-marketing-2023/4-policy]
    move: [who-food-marketing-2023/4-reach]
    close: [who-food-marketing-2023/4-reach]
    power: [who-food-marketing-2023/4-reach]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Protecting children from harmful food marketing' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Review food marketing policy"] --> required{"Binding restrictions<br/>for every child age?"}
  required -->|no| extend["Extend mandatory coverage<br/>to all children"]
  required -->|yes| products["Classify products with a<br/>government-led nutrient profile"]
  extend --> products
  products --> move{"Can promotion shift<br/>to another channel,<br/>setting or age group?"}
  move -->|yes| close["Close gaps across media<br/>and settings"]
  move -->|no| power["Restrict persuasive techniques<br/>as well as exposure"]
  close --> power
```

Focus on products high in saturated fat, trans fat, free sugars or salt. Consider digital channels and persuasive techniques such as games and endorsements. This is a policy assessment.
