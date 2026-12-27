---
title: "Obesity in adults: programmes and GLP-1 medicines"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Behavioural programmes for all adults with obesity, and where GLP-1 medicines may come in."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Obesity }]
  specialties: [General practice, Endocrinology, Nutrition]
  systems: [Endocrine system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    bmi: [uspstf-obesity-adults-2018/offer, who-glp1-2025/1]
    no: [uspstf-obesity-adults-2018/offer]
    prog: [uspstf-obesity-adults-2018/offer]
    how: [uspstf-obesity-adults-2018/how]
    med: [who-glp1-2025/1]
    stay: [uspstf-obesity-adults-2018/how]
    preg: [who-glp1-2025/1]
    not: [who-glp1-2025/1]
    glp: [who-glp1-2025/1]
    with: [who-glp1-2025/2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Obesity in adults: programmes and GLP-1 medicines" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: "Stomach", latin: "gaster", select: ["ZA:Stomach"] }
links:
  - { from: 'box:glp', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult"]
  bmi{"BMI of 30 or more?"}
  no(["Outside these recommendations"])
  prog["Offer or refer to an intensive behavioural programme"]
  how["Diet and activity, 12 sessions or more in the first year, aim: 5% loss"]
  med{"Long-term medicine considered?"}
  stay(["Continue the programme"])
  preg{"Pregnant?"}
  not(["No GLP-1 medicine"])
  glp["GLP-1 medicine may be used: liraglutide, semaglutide or tirzepatide"]
  with(["Together with diet and activity support"])
  start --> bmi
  bmi -->|"no"| no
  bmi -->|"yes"| prog
  prog --> how
  how --> med
  med -->|"no"| stay
  med -->|"yes"| preg
  preg -->|"yes"| not
  preg -->|"no"| glp
  glp --> with
```
