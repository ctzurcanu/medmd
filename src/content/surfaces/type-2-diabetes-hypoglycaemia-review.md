---
title: "Preventing another low glucose episode in type 2 diabetes"
license: cc-by-4.0
diagram:
  summary: "Review meals, activity, medicines and injection sites after recovery and identify when to adjust glycaemic goals."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Diabetes mellitus, type 2" }, { name: "Hypoglycaemia" }]
  specialties: [Endocrinology, General practice]
  systems: [Endocrine system]
  stages: [Follow-up, Prevention]
  patients: [Adults]
  boxes:
    start: [ar-type-2-diabetes-2019/p37causes]
    insulin: [ar-type-2-diabetes-2019/p37causes]
    sites: [ar-type-2-diabetes-2019/p37causes]
    adjust: [ar-type-2-diabetes-2019/p37causes]
    risks: [ar-type-2-diabetes-2019/p37causes, ar-type-2-diabetes-2019/p56targets]
    pattern: [ar-type-2-diabetes-2019/p56targets]
    goals: [ar-type-2-diabetes-2019/p56targets]
    technique: [ar-type-2-diabetes-2019/p37technique]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Preventing another low glucose episode in type 2 diabetes" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Adult with type 2 diabetes<br/>after recovery from hypoglycaemia"] --> risks["Review meals, carbohydrate intake,<br/>unusual exercise and alcohol"]
  risks --> insulin{"Using insulin?"}
  insulin -->|yes| sites["Inspect injection sites"]
  sites --> technique["Look for lipodystrophy<br/>Review technique and adherence"]
  insulin -->|no| adjust["Address modifiable factors<br/>Consider dose or medicine change"]
  technique --> adjust
  adjust --> pattern{"Recurrent, nocturnal<br/>or severe episodes?"}
  pattern -->|yes| goals["Reassess individual glucose targets"]
```

Point at a box to see its supporting recommendation.

This is Argentina’s review after recovery. For immediate care see [low blood sugar in adults](../low-blood-sugar-adults/).
