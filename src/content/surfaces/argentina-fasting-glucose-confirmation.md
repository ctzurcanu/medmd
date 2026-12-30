---
title: "Confirming an abnormal fasting glucose in Argentina"
license: cc-by-4.0
diagram:
  summary: "Choose repeat fasting glucose or a 75 g tolerance test and identify when another diagnostic result is needed."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Diabetes mellitus, type 2" }, { name: "Prediabetic state" }]
  specialties: [Endocrinology, General practice]
  systems: [Endocrine system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [ar-type-2-diabetes-2019/p11repeat, ar-type-2-diabetes-2019/p11load]
    repeat: [ar-type-2-diabetes-2019/p11repeat]
    load: [ar-type-2-diabetes-2019/p11load]
    normal: [ar-type-2-diabetes-2019/p11twohour]
    impaired: [ar-type-2-diabetes-2019/p11twohour]
    second: [ar-type-2-diabetes-2019/p11twohour]
    confirm: [ar-type-2-diabetes-2019/p11confirm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Confirming an abnormal fasting glucose in Argentina" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Asymptomatic nonpregnant adult<br/>Abnormal fasting plasma glucose<br/>in mg/dL?"}
  start -->|126 or more| repeat["Repeat fasting plasma glucose"]
  start -->|110–125 without risk factors| load["75 g oral glucose tolerance test<br/>Check the two-hour value"]
  start -->|100–125 with risk factors| load
  load -->|below 140| normal["Two-hour result normal"]
  load -->|140–199| impaired["Impaired glucose tolerance"]
  load -->|200 or more| second["Diabetes-range two-hour result"]
  second --> confirm["Two diabetes-range results<br/>required for confirmation"]
  repeat --> confirm
```

Point at a box to see its supporting recommendation.

This is the follow-up test strategy in Argentina’s national brief guide. The risk factors on page 9 include age 45 or over, family history and prior gestational diabetes. A normal two-hour value does not erase an abnormal fasting result.
