---
title: "Prediabetes and type 2 diabetes: screening"
license: uspstf
diagram:
  summary: "Who is tested for diabetes, the cut-offs, and what each result leads to."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: "Diabetes mellitus, type 2" }, { name: Prediabetic state }]
  specialties: [General practice, Endocrinology]
  systems: [Endocrine system]
  stages: [Screening, Diagnosis]
  patients: [Adults]
  boxes:
    start: none
    who: [uspstf-diabetes-2021/screen]
    early: [uspstf-diabetes-2021/earlier]
    no: [uspstf-diabetes-2021/screen]
    test: [uspstf-diabetes-2021/screen, uspstf-diabetes-2021/cutoffs]
    result: [uspstf-diabetes-2021/cutoffs]
    normal: [uspstf-diabetes-2021/interval]
    pre: [uspstf-diabetes-2021/screen, uspstf-diabetes-2021/positive]
    repeat: [uspstf-diabetes-2021/positive]
    diab: [uspstf-diabetes-2021/positive]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Prediabetes and type 2 diabetes: screening" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: pancreas, label: "Pancreas", latin: "pancreas", select: ["ZA:Pancreas"], view: front }
links:
  - { from: 'box:diab', to: pancreas, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult without symptoms of diabetes"]
  who{"35 to 70, with overweight or obesity?"}
  early{"Higher risk by family, group or history?"}
  no(["No routine screening"])
  test["Fasting glucose, HbA1c or tolerance test"]
  result{"HbA1c or matching glucose?"}
  normal(["Under 5.7%: test again in about 3 years"])
  pre(["5.7 to 6.4%, prediabetes: lifestyle programme or metformin"])
  repeat["6.5% or more: repeat to confirm"]
  diab(["Type 2 diabetes: start care"])
  start --> who
  who -->|"yes"| test
  who -->|"no"| early
  early -->|"yes"| test
  early -->|"no"| no
  test --> result
  result -->|"normal"| normal
  result -->|"between"| pre
  result -->|"high"| repeat
  repeat -->|"confirmed"| diab
```
