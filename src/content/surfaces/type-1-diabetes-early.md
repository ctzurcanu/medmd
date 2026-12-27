---
title: 'Type 1 diabetes before symptoms'
license: cc-by-nc-4.0
diagram:
  summary: 'What to do when antibodies are found.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Type 1 diabetes' }]
  specialties: [Endocrinology, Paediatrics]
  systems: [Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: none
    n: [ispad-stages-2024/two, ispad-stages-2024/one]
    one: [ispad-stages-2024/one]
    test: [ispad-stages-2024/ogtt]
    gl: [ispad-stages-2024/ogtt]
    s1: [ispad-stages-2024/s1]
    s2: [ispad-stages-2024/s2]
    s3: none
    teach: [ispad-stages-2024/teach]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Type 1 diabetes before symptoms' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: pancreas, label: Pancreas, latin: 'pancreas', select: ['ZA:Pancreas'], view: front }
links:
  - { from: 'box:start', to: pancreas, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Islet antibodies found, and<br/>confirmed in a second sample"] --> n{"How<br/>many?"}
  n -->|one| one["Glucose and HbA1c every 6–12<br/>months, by age"]
  n -->|two or more| test["This is early type 1 diabetes:<br/>oral glucose test"]
  test --> gl{"Glucose?"}
  gl -->|normal, stage 1| s1["Check every 3, 6 or 12<br/>months, by age"]
  gl -->|raised, stage 2| s2["Specialist; check<br/>every 3 months"]
  gl -->|diabetes, stage 3| s3["Begin insulin<br/>care"]
  s1 --> teach["Teach the signs: thirst, much<br/>urine, weight loss"]
  s2 --> teach
```

Point at a box to see the recommendation behind it.

In some countries teplizumab can delay stage 3 in people with stage 2; that, the second sample and insulin in stage 3 are general knowledge.
