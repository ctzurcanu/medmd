---
title: "Nutritional review after bariatric surgery"
license: cc-by-4.0
diagram:
  summary: "Look for clinical signs of deficiency, review initial blood tests and arrange lifelong nutritional follow-up."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Obesity" }, { name: "Nutritional deficiency" }]
  specialties: [Surgery, Nutrition, General practice]
  systems: [Digestive system]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    start: [nz-adult-weight-2017/p28lifelong]
    follow: [nz-adult-weight-2017/p28lifelong]
    clinical: [nz-adult-weight-2017/p29clinical]
    tests: [nz-adult-weight-2017/p29labs]
    abnormal: [nz-adult-weight-2017/p29clinical, nz-adult-weight-2017/p29labs]
    further: [nz-adult-weight-2017/p29labs]
    care: [nz-adult-weight-2017/p29support]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Nutritional review after bariatric surgery" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, select: ['ZA:Stomach'], view: front }
links:
  - { from: 'box:start', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult after bariatric surgery"] --> clinical["Check for signs of nutrient deficiency<br/>including weakness and altered sensation"]
  start --> tests["Review blood count, calcium,<br/>magnesium, phosphate and albumin"]
  tests --> abnormal{"Abnormal findings?"}
  clinical --> abnormal
  abnormal -->|yes| further["Arrange further micronutrient assessment"]
  further --> follow["Continue lifelong nutritional review"]
  abnormal -->|no| follow
  start --> care["Continue dietary counselling<br/>and support gradual activity"]
```

Point at a box to see its supporting recommendation.

This is the nutritional assessment component of New Zealand’s 2017 guidance. Follow current procedure-specific protocols for testing and supplementation.
