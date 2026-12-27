---
title: "High body mass index in children: intervention"
license: uspstf
diagram:
  summary: "Which children with a high BMI are offered an intensive programme."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Pediatric obesity }]
  specialties: [Paediatrics, General practice, Nutrition]
  systems: [Endocrine system]
  stages: [Screening, Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: [uspstf-obesity-children-2024/intervene]
    bmi: [uspstf-obesity-children-2024/intervene]
    high: [uspstf-obesity-children-2024/intervene]
    usual: [uspstf-obesity-children-2024/intervene]
    prog: [uspstf-obesity-children-2024/intervene]
    dose: [uspstf-obesity-children-2024/dose]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "High body mass index in children: intervention" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Child of 6 or older"]
  bmi["Work out BMI and its percentile for age and sex"]
  high{"95th percentile or higher?"}
  usual(["Outside this recommendation"])
  prog["Comprehensive, intensive behavioural programme: provide or refer"]
  dose(["26 contact hours or more"])
  start --> bmi
  bmi --> high
  high -->|"no"| usual
  high -->|"yes"| prog
  prog --> dose
```
