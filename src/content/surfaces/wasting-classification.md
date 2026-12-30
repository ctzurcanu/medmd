---
title: 'Acute malnutrition at 6–59 months'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How nutritional oedema, arm circumference and weight for length or height determine severity.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Malnutrition' }, { name: 'Wasting' }, { name: 'Oedema' }]
  specialties: [Paediatrics, Nutrition]
  systems: [Whole body]
  stages: [Screening, Diagnosis]
  patients: [Infants, Children]
  boxes:
    start: [who-wasting-2023/B1]
    oedema: [who-wasting-2023/p7-severe]
    arm: [who-wasting-2023/p7-severe]
    low: [who-wasting-2023/p7-severe]
    severe: [who-wasting-2023/p7-severe]
    moderate: [who-wasting-2023/p7-moderate]
    support: [who-wasting-2023/p7-moderate]
    outside: [who-wasting-2023/p7-moderate]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Acute malnutrition at 6–59 months' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brachial, label: 'Upper arm (biceps)', select: ['TA98MAJORMUSCLE:A04.6.02.013'], view: front }
links:
  - { from: 'box:arm', to: brachial, type: shown-on-body }
  - { from: 'box:moderate', to: brachial, type: shown-on-body }
---

```mermaid
flowchart TD
  start["At 6–59 months, triage first.<br/>Treat emergencies immediately"] --> oedema{"Nutritional oedema<br/>in both feet?"}
  oedema -->|yes| severe(["Severe acute malnutrition<br/>Assess for admission"])
  oedema -->|no| arm{"Mid-upper arm<br/>circumference<br/>below 115 mm?"}
  arm -->|yes| severe
  arm -->|no| low{"Weight-for-length or<br/>height z-score below −3?"}
  low -->|yes| severe
  low -->|no| moderate{"Circumference below<br/>125 mm or z-score<br/>below −2?"}
  moderate -->|yes| support(["Moderate wasting<br/>Assess food needs"])
  moderate -->|no| outside(["These measures do not<br/>indicate acute malnutrition"])
  click severe "/diagrams/severe-wasting-triage"
  click support "/diagrams/moderate-wasting-food"
```

This chart assumes both measurements are available. A single severe criterion takes precedence. Nutritional oedema pits on pressure and begins in both feet. Use the WHO growth standards for the weight-for-length or weight-for-height z-score.
