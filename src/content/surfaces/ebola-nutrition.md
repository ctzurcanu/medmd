---
title: 'Nutrition in Ebola treatment centres'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How appetite and swallowing affect feeding for adults and children older than six months.'
  topic: 'Infections'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Ebola virus disease' }, { name: 'Malnutrition' }]
  specialties: [Nutrition, Infectious diseases, Emergency medicine]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Infants, Children, Adults]
  boxes:
    start: [who-nutrition-2019/6E-stage]
    fluid: [who-nutrition-2019/6E-stage]
    resus: [who-nutrition-2019/6E-stage]
    safe: [who-nutrition-2019/6E-stage, who-nutrition-2019/6E-texture]
    team: [who-nutrition-2019/6E-texture]
    appetite: [who-nutrition-2019/6E-stage]
    liquid: [who-nutrition-2019/6E-stage]
    texture: [who-nutrition-2019/6E-texture]
    soft: [who-nutrition-2019/6E-texture]
    food: [who-nutrition-2019/6E-texture]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Nutrition in Ebola treatment centres' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Ebola treatment centre<br/>Age over 6 months"] --> fluid{"Severe dehydration?"}
  fluid -->|yes| resus(["Prioritise urgent rehydration<br/>under the treatment protocol"])
  fluid -->|no| safe{"Alert and able to<br/>swallow safely?"}
  safe -->|no| team(["Specialist feeding assessment<br/>Avoid unsafe oral feeding"])
  safe -->|yes| appetite{"Very poor appetite?"}
  appetite -->|yes| liquid(["Assess suitable fortified<br/>liquid nutrition"])
  appetite -->|no| texture{"Difficulty eating?"}
  texture -->|yes| soft(["Adapt texture to ability<br/>Consider porridge or mashed food"])
  texture -->|no| food(["Offer suitable family meals<br/>or fortified food"])
```

Adapt food to nutritional status and recovery. Avoid lipid-based supplements with swallowing difficulty. Current emergency protocols govern fluid management and suspected shock.
