---
title: 'Sport with type 1 diabetes'
license: cc-by-nc-4.0
diagram:
  summary: 'Check ketones and glucose, then go.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Type 1 diabetes' }]
  specialties: [Endocrinology, Paediatrics]
  systems: [Endocrine system]
  stages: [Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: [ispad-exercise-2022/meal]
    glu: [ispad-exercise-2022/range]
    low: none
    high: [ispad-exercise-2022/stop, ispad-exercise-2022/half]
    stop: [ispad-exercise-2022/stop]
    wait: [ispad-exercise-2022/half]
    go: [ispad-exercise-2022/range, ispad-exercise-2022/carb]
    bed: [ispad-exercise-2022/bed]
    snack: [ispad-exercise-2022/bed]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sport with type 1 diabetes' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Before sport: glucose; plan less<br/>insulin with the meal"] --> glu{"Glucose?"}
  glu -->|under 5 mmol/L| low["Take carbohydrate,<br/>check again"]
  low --> glu
  glu -->|5 to 15| go["Go; 0.3–0.5 g/kg<br/>carbohydrate each hour"]
  glu -->|over 15| high{"Blood<br/>ketones?"}
  high -->|1.5 or more| stop["No sport; treat<br/>the ketones"]
  high -->|0.6 to 1.4| wait["Half a correction dose;<br/>wait until clear"]
  high -->|under 0.6| go
  go --> bed{"At bedtime<br/>under 10?"}
  bed -->|yes| snack["Slow carbohydrate without<br/>insulin; protein if under 7"]
```

Point at a box to see the recommendation behind it.

5, 10 and 15 mmol/L are 90, 180 and 270 mg/dL. Always carry fast sugar. For a low value see [hypoglycaemia in children](../hypoglycaemia-children/).
