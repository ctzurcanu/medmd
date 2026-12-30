---
title: 'Preventing wasting during food insecurity'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When to consider specially formulated food for children aged 6–23 months and how to prioritise households.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Wasting' }, { name: 'Food insecurity' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Infants, Children]
  boxes:
    start: [who-wasting-2023/D2, who-wasting-2023/D3]
    shortage: [who-wasting-2023/D3]
    consider: [who-wasting-2023/D3]
    target: [who-wasting-2023/D3]
    focus: [who-wasting-2023/D3]
    all: [who-wasting-2023/D3]
    care: [who-wasting-2023/D2, who-wasting-2023/D4]
    avoid: [who-wasting-2023/D4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventing wasting during food insecurity' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Prevention at 6–23 months<br/>Support feeding and family diets"] --> shortage{"High food insecurity<br/>in this area or period?"}
  shortage -->|yes| consider["Consider temporary provision of<br/>specially formulated foods"]
  consider --> target{"Can the most vulnerable<br/>households be identified?"}
  target -->|yes| focus["Prioritise those families"]
  target -->|no| all["Consider all households<br/>with children aged 6–23 months"]
  shortage -->|no| care["Maintain feeding counselling<br/>and support for family diets"]
  all --> care
  focus --> care
  care --> avoid(["Avoid micronutrient powders<br/>solely to prevent wasting"])
```

WHO lists small- or medium-quantity lipid-based nutrient supplements as options. This is a prevention decision. A child who already has wasting or oedema needs clinical assessment.
