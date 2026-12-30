---
title: 'Nutrition assessment during TB treatment'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'Which age-specific measurements to use and who should receive nutritional support from diagnosis onwards.'
  topic: 'Infections'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Tuberculosis' }, { name: 'Malnutrition' }]
  specialties: [Infectious diseases, Nutrition]
  systems: [Whole body]
  stages: [Diagnosis, Treatment, Follow-up]
  patients: [Children, Adults]
  boxes:
    start: [who-tb-comorbidities-2025/N1]
    age: [who-tb-comorbidities-2025/N-table1]
    growth: [who-tb-comorbidities-2025/N-table1]
    child: [who-tb-comorbidities-2025/N-table1]
    adult: [who-tb-comorbidities-2025/N-table1]
    low: [who-tb-comorbidities-2025/N3, who-tb-comorbidities-2025/N-table1]
    cause: [who-tb-comorbidities-2025/N-table1]
    offer: [who-tb-comorbidities-2025/N3]
    follow: [who-tb-comorbidities-2025/N1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Nutrition assessment during TB treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: arm, label: 'Upper arm (biceps)', select: ['TA98MAJORMUSCLE:A04.6.02.013'], view: front }
links:
  - { from: 'box:growth', to: arm, type: shown-on-body }
---

```mermaid
flowchart TD
  start["At TB diagnosis and during treatment<br/>Assess nutrition and offer counselling"] --> age{"Age?"}
  age -->|under 5| growth["Check growth, arm size<br/>where appropriate and oedema"]
  age -->|5–19 years| child["Use BMI for age"]
  age -->|over 19| adult["Assess adult BMI"]
  growth --> low{"Undernutrition?"}
  child --> low
  adult --> low
  low -->|yes| cause["Assess illness and food access"]
  cause --> offer["Offer nutritional support<br/>for any grade of undernutrition"]
  low -->|no| follow(["Continue nutritional review<br/>throughout TB treatment"])
  offer --> follow
```

Consider HIV, diabetes, intestinal worms or chronic diarrhoea as contributors. Options include food provision, formulated products and financial help. In children under five use WHO child growth standards. For mid-upper arm circumference criteria at 6–59 months see [wasting classification](../wasting-classification/).
