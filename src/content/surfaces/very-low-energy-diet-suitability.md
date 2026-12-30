---
title: "Suitability and follow-up for a very low energy diet"
license: cc-by-4.0
diagram:
  summary: "Screen for reasons to avoid a supervised very low energy diet and plan support when meal replacements end."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Obesity" }, { name: "Overweight" }]
  specialties: [General practice, Nutrition]
  systems: [Endocrine system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [nz-adult-weight-2017/p14age]
    age: [nz-adult-weight-2017/p14age]
    medical: [nz-adult-weight-2017/p14exclusions]
    avoid: [nz-adult-weight-2017/p14age, nz-adult-weight-2017/p14exclusions]
    support: [nz-adult-weight-2017/p14monitor]
    maintain: [nz-adult-weight-2017/p14monitor]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Suitability and follow-up for a very low energy diet" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Adult being assessed for a<br/>very low energy diet"] --> age{"Pregnant, breastfeeding<br/>or older than 65?"}
  age -->|yes| avoid["Unsuitable under this guidance"]
  age -->|no| medical{"GFR below 45 mL/min, severe<br/>psychological disturbance, substance misuse,<br/>porphyria, recent heart attack<br/>or unstable angina?"}
  medical -->|yes| avoid
  medical -->|no and otherwise suitable| support["If selected, use a short<br/>supervised course with regular review"]
  support --> maintain["Continue maintenance support<br/>after meal replacements end"]
```

Point at a box to see its supporting recommendation.

This is a clinical suitability check from New Zealand’s 2017 guidance. It does not prescribe a diet or establish eligibility without an individual assessment. GFR means glomerular filtration rate.
