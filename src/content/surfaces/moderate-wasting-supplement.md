---
title: 'Choosing supplementary food for moderate wasting'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Which product to use once the need for specially formulated food is established, and how much energy it should supply.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Wasting' }, { name: 'Malnutrition' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Infants, Children]
  boxes:
    start: [who-wasting-2023/B15]
    lipid: [who-wasting-2023/B15]
    prefer: [who-wasting-2023/B15]
    blend: [who-wasting-2023/B15]
    total: [who-wasting-2023/B16]
    part: [who-wasting-2023/B16]
    rest: [who-wasting-2023/B11, who-wasting-2023/B16]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Choosing supplementary food for moderate wasting' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Moderate wasting at 6–59 months<br/>Specially formulated food indicated"] --> lipid{"Lipid-based nutrient<br/>supplement available?"}
  lipid -->|yes| prefer["Prefer the lipid-based product"]
  lipid -->|no| blend["Prefer an improved fortified blend<br/>over a basic fortified blend"]
  prefer --> total["Estimate total energy for recovery<br/>About 100–130 kcal/kg/day"]
  blend --> total
  total --> part["Aim for 40–60% of that total<br/>from the formulated food"]
  part --> rest(["Include nutrient-dense foods<br/>to meet remaining needs"])
```

Improved blends contain added oil, milk or sugar. The energy estimate covers the whole diet. Use the [moderate wasting assessment](../moderate-wasting-food/) to identify children who may need priority for supplementary food.
