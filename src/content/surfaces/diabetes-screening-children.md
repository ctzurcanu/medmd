---
title: 'Screening young people for prediabetes and type 2 diabetes'
license: uspstf
diagram:
  summary: 'Distinguish screening from diagnostic testing below age 18 and confirm a screening abnormality before starting preventive care.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Prediabetes' }, { name: 'Type 2 diabetes' }]
  specialties: [General practice, Paediatrics, Endocrinology]
  systems: [Endocrine system]
  stages: [Screening, Follow-up]
  patients: [Children, Adolescents]
  boxes:
    start: [uspstf-paediatric-diabetes-2022/scope]
    symptoms: [uspstf-paediatric-diabetes-2022/scope]
    assess: [uspstf-paediatric-diabetes-2022/scope]
    preg: [uspstf-paediatric-diabetes-2022/scope]
    antenatal: none
    risk: [uspstf-paediatric-diabetes-2022/risk]
    evidence: [uspstf-paediatric-diabetes-2022/uncertain]
    test: [uspstf-paediatric-diabetes-2022/tests]
    confirm: [uspstf-paediatric-diabetes-2022/tests]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Screening young people for prediabetes and type 2 diabetes' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: pancreas, label: Pancreas, select: ['ZA:Pancreas'], view: front }
links:
  - { from: 'box:start', to: pancreas, type: shown-on-body }
  - { from: 'box:test', to: pancreas, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Patient under 18"] --> symptoms{"Symptoms, known diabetes<br/>or prediabetes?"}
  symptoms -->|Yes| assess(["Provide diagnostic or ongoing care"])
  symptoms -->|No| preg{"Pregnant?"}
  preg -->|Yes| antenatal(["Gestational diabetes screening"])
  preg -->|No| risk["Review family history<br/>and excess abdominal fat"]
  risk --> evidence["Net benefit of routine<br/>screening remains uncertain"]
  evidence -->|If testing is chosen| test["Fasting glucose, HbA1c<br/>or glucose tolerance test"]
  test -->|Abnormal| confirm(["Confirm with repeat testing<br/>before starting an intervention"])
  click antenatal "/diagrams/gestational-diabetes-screening"
```

Some children with prediabetes return to normal glucose levels without treatment. The repeat-testing advice is for an asymptomatic screening result. A child with symptoms needs prompt assessment.
