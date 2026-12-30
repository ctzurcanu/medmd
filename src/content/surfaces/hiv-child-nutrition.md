---
title: 'Nutritional care for children living with HIV'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Planning support at six months to fourteen years according to growth, food access and micronutrient needs.'
  topic: 'Infections'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'HIV infection' }, { name: 'Malnutrition' }]
  specialties: [Infectious diseases, Paediatrics]
  systems: [Immune system]
  stages: [Treatment, Follow-up]
  patients: [Infants, Children, Adolescents]
  boxes:
    start: [who-nutrition-2019/6A-child]
    severe: [who-nutrition-2019/6A-child, who-wasting-2023/7.2]
    care: none
    plan: [who-nutrition-2019/6A-child]
    available: [who-nutrition-2019/6A-diet]
    diet: [who-nutrition-2019/6A-diet]
    extra: [who-nutrition-2019/6A-diet]
    monitor: [who-nutrition-2019/6A-child]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Nutritional care for children living with HIV' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Child aged 6 months to 14 years<br/>living with HIV<br/>Assess growth and nutritional status"] --> severe{"Under 5 with severe<br/>wasting or nutritional<br/>oedema?"}
  severe -->|yes| care(["Coordinate HIV and wasting care"])
  severe -->|no| plan["Create an individual nutrition plan<br/>Address identified malnutrition"]
  plan --> available{"Can local foods meet<br/>micronutrient needs?"}
  available -->|yes| diet["Support a varied diet"]
  available -->|no| extra["Include fortified foods or<br/>appropriate supplements"]
  extra --> monitor(["Review growth and development"])
  diet --> monitor
  click care "/diagrams/hiv-severe-wasting"
```

Base the care plan on the child’s clinical and nutritional status. Check what the child already receives in foods or supplements before adding nutrients. Promptly address acute illness at any age.
