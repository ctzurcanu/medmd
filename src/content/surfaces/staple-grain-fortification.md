---
title: 'Fortifying wheat, maize and rice'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How the staple food changes which micronutrients to include in a population programme.'
  topic: 'Metabolism and weight'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Micronutrient deficiency' }, { name: 'Iron deficiency' }]
  specialties: [Nutrition, Public health]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Children, Adults]
  boxes:
    start: [who-nutrition-2019/IB-maize, who-nutrition-2019/IB-rice, who-nutrition-2019/IB-overlap]
    choice: [who-nutrition-2019/IB-maize, who-nutrition-2019/IB-rice, who-wheat-2022/iron]
    wheat: [who-wheat-2022/iron, who-wheat-2022/folate, who-wheat-2022/zinc]
    maize: [who-nutrition-2019/IB-maize]
    rice: [who-nutrition-2019/IB-rice]
    review: [who-nutrition-2019/IB-overlap]
    plan: [who-nutrition-2019/IB-overlap]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fortifying wheat, maize and rice' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Assess local consumption<br/>and nutrient gaps"] --> choice{"Which staple?"}
  choice -->|wheat flour| wheat["Include bioavailable iron<br/>and folic acid<br/>Consider zinc"]
  choice -->|maize flour or meal| maize["Use iron and folic acid<br/>Check local processing"]
  choice -->|rice| rice["Use iron<br/>Consider vitamin A<br/>or folic acid"]
  wheat --> review["Review all fortified foods<br/>and supplement programmes"]
  maize --> review
  rice --> review
  review --> plan(["Adjust fortification levels<br/>for combined intake"])
```

Use the 2022 WHO guideline for wheat flour. Iron and folic acid target different outcomes. Folic acid helps prevent neural tube defects. These are programme decisions about staple foods.
