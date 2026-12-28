---
title: 'Underactive thyroid: older people, heart, and high TSH in spite of tablets'
license: cc-by-4.0
diagram:
  summary: 'Special situations.'
  topic: Hormones
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Hypothyroidism' }]
  specialties: [Endocrinology, Geriatrics]
  systems: [Endocrine system]
  stages: [Treatment]
  patients: [Older people, Adults]
  boxes:
    start: [sbem-hypo-2022/age]
    tab: none
    rep: [sbem-hypo-2022/age]
    ten: [sbem-hypo-2022/ten, sbem-hypo-2022/heart]
    watch: [sbem-hypo-2022/age]
    low: [sbem-hypo-2022/old, sbem-hypo-2022/lt3]
    goal: [sbem-hypo-2022/old]
    take: [sbem-hypo-2022/ref]
    abs: [sbem-hypo-2022/ref]
    weekly: [sbem-hypo-2022/ref]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Underactive thyroid: older people, heart, and high TSH in spite of tablets' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["TSH is<br/>too high"] --> tab{"Already takes<br/>levothyroxine?"}
  tab -->|no| rep["Repeat after 2–3 months;<br/>limits by age"]
  rep --> ten{"10 or more, or<br/>free T4 low?"}
  ten -->|no| watch["No tablets; test again<br/>in 6–12 months"]
  ten -->|yes| low["Over 65 or heart disease: begin with<br/>12.5–25 micrograms, slowly up"]
  low --> goal["Older people: TSH 2–6; test<br/>4–8 weeks after each change"]
  tab -->|yes| take{"Taken daily, fasting,<br/>away from iron and calcium?"}
  take -->|no| weekly["Correct that; supervised doses<br/>if it is forgotten"]
  take -->|yes| abs["Look for coeliac disease, gastritis,<br/>surgery, other medicines"]
```

Point at a box to see the recommendation behind it.

The times before repeating and the first dose are general knowledge. Not for pregnancy. See [underactive thyroid](../underactive-thyroid/).
