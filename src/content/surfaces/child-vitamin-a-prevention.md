---
title: 'Preventive vitamin A for children aged 6–59 months'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How population survey findings determine the indication, including for children with HIV.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Vitamin A deficiency' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Infants, Children]
  boxes:
    start: [who-nutrition-2019/2E-setting]
    eyes: [who-nutrition-2019/2E-setting]
    serum: [who-nutrition-2019/2E-setting]
    skip: [who-nutrition-2019/2E-setting]
    age: [who-nutrition-2019/2E-ages]
    infant: [who-nutrition-2019/2E-ages]
    child: [who-nutrition-2019/2E-ages]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventive vitamin A for children aged 6–59 months' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:eyes', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Assess local vitamin A deficiency"] --> eyes{"Night blindness at least<br/>1% at 24–59 months?"}
  eyes -->|no| serum{"Low serum retinol in<br/>at least 20% at<br/>6–59 months?"}
  serum -->|no| skip(["Criteria for routine high-dose<br/>prevention are not met"])
  eyes -->|yes| age{"Child’s age?"}
  serum -->|yes| age
  age -->|6–11 months| infant(["100 000 IU orally once<br/>in this age band"])
  age -->|12–59 months| child(["200 000 IU orally<br/>every 4–6 months"])
```

Low retinol in this survey means 0.70 µmol/L or less. Check the previous dose before giving vitamin A. Measles, eye signs of deficiency and [severe wasting during therapeutic feeding](../wasting-vitamin-a/) need separate assessment.
