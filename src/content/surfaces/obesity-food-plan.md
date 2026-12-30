---
title: "Agreeing on an eating plan for adult obesity"
license: cc-by-4.0
diagram:
  summary: "Build a sustainable plan around local foods and assess whether a temporary alternative is suitable for a specific goal."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Obesity" }]
  specialties: [General practice, Nutrition]
  systems: [Endocrine system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [ar-adult-obesity-2023/r07]
    foods: [ar-adult-obesity-2023/r08]
    fit: [ar-adult-obesity-2023/r09]
    continue: [ar-adult-obesity-2023/r09]
    request: [ar-adult-obesity-2023/r10]
    risk: [ar-adult-obesity-2023/r10]
    short: [ar-adult-obesity-2023/r10]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Agreeing on an eating plan for adult obesity" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Adult choosing obesity treatment<br/>Combine nutrition, activity<br/>and behavioural support"] --> fit["Agree on an affordable plan<br/>that fits daily life and local foods"]
  fit --> foods["Emphasise fresh foods<br/>Limit ultra-processed products"]
  foods --> request{"Patient wants a temporary<br/>alternative for a short-term goal?"}
  request -->|no| continue["Continue the agreed<br/>long-term plan"]
  request -->|yes| risk["Arrange a risk assessment<br/>by a trained professional"]
  risk -->|suitable| short["Consider a temporary change<br/>for at most 3 months"]
  short --> continue
```

Point at a box to see its supporting recommendation.

Argentina’s three-month limit applies to temporary alternatives to a balanced eating plan. The ongoing nutrition and behavioural programme continues.
