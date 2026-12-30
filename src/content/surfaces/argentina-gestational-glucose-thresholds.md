---
title: "Gestational diabetes test thresholds in Argentina"
license: cc-by-4.0
diagram:
  summary: "Interpret the fasting and two-hour results under Argentina’s national 75 g oral glucose tolerance test protocol."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Gestational diabetes" }]
  specialties: [Obstetrics, Endocrinology]
  systems: [Endocrine system]
  stages: [Diagnosis]
  patients: [Pregnant women]
  boxes:
    start: [ar-gestational-glucose-2023/timing]
    fasting: [ar-gestational-glucose-2023/test]
    first: [ar-gestational-glucose-2023/criteria]
    second: [ar-gestational-glucose-2023/criteria]
    below: [ar-gestational-glucose-2023/criteria]
    meets: [ar-gestational-glucose-2023/criteria]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Gestational diabetes test thresholds in Argentina" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Gestational diabetes testing in Argentina<br/>Usually at 24–28 weeks"] --> fasting["Check fasting glucose after<br/>8–12 hours without food"]
  fasting --> first{"Fasting glucose<br/>at least 100 mg/dL?"}
  first -->|yes| meets["Argentine gestational glucose<br/>threshold reached"]
  first -->|no| second{"After 75 g oral glucose,<br/>two-hour result at least 140 mg/dL?"}
  second -->|yes| meets
  second -->|no| below["Both results below<br/>the national thresholds"]
```

Point at a box to see its supporting recommendation.

This chart interprets valid results under Argentina’s protocol. Use the full protocol for interrupted testing and evaluate overt diabetes separately. Other national criteria differ.
