---
title: "When to reassess adult weight and health risks"
license: cc-by-4.0
diagram:
  summary: "Combine BMI trend with waist circumference to decide between routine monitoring, brief advice and a full health assessment."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Obesity" }, { name: "Overweight" }]
  specialties: [General practice, Nutrition]
  systems: [Endocrine system]
  stages: [Screening, Follow-up]
  patients: [Adults]
  boxes:
    start: [nz-adult-weight-2017/p06monitor, nz-adult-weight-2017/p06annual, nz-adult-weight-2017/p06advice, nz-adult-weight-2017/p07assess]
    routine: [nz-adult-weight-2017/p06annual]
    brief: [nz-adult-weight-2017/p06advice]
    waist: [nz-adult-weight-2017/p06monitor, nz-adult-weight-2017/p06waist]
    assess: [nz-adult-weight-2017/p07assess]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When to reassess adult weight and health risks" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Adult weight review<br/>BMI in kg/m² and recent trend?"}
  start -->|18.5 to below 25, stable| routine["Monitor weight<br/>ideally each year"]
  start -->|18.5 to below 25, rising| brief["Brief food and activity advice<br/>Review weight and waist<br/>in 6–12 months"]
  start -->|25–29.9| waist{"Waist relative to<br/>the higher-risk threshold?"}
  waist -->|below| brief
  waist -->|above| assess["Discuss health risks<br/>Take a full history and examine"]
  start -->|30 or higher| assess
```

Point at a box to see its supporting recommendation.

New Zealand’s 2017 guide uses waist thresholds of 88 cm for women and 102 cm for men, with lower thresholds to consider for Asian adults. It leaves exact waist equality unspecified. Interpret BMI cautiously in muscular adults.
