---
title: 'Chronic myeloid leukaemia: is the tablet working?'
license: cc-by-4.0
diagram:
  summary: 'BCR::ABL1 levels at 3, 6 and 12 months.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chronic myeloid leukaemia' }]
  specialties: [Haematology, Oncology]
  systems: [Blood]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    start: none
    m3: [eln-cml-2025/m3]
    m6: [eln-cml-2025/m6]
    m12: [eln-cml-2025/m12]
    warn: [eln-cml-2025/m6, eln-cml-2025/m12]
    bad: [eln-cml-2025/mut, eln-cml-2025/loss]
    good: [eln-cml-2025/tfr]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Chronic myeloid leukaemia: is the tablet working?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Tablet (tyrosine kinase<br/>inhibitor) started"] --> m3{"3 months:<br/>10% or less?"}
  m3 -->|yes| m6{"6 months:<br/>1% or less?"}
  m3 -->|no, twice| bad["Taken every day? Mutation test,<br/>change the tablet"]
  m6 -->|yes| m12{"12 months:<br/>0.1% or less?"}
  m6 -->|over 10%| bad
  m6 -->|1–10%| warn["Warning: test<br/>more often"]
  m12 -->|yes| good["Good: go on; later<br/>perhaps stop"]
  m12 -->|0.1–1%| warn
  m12 -->|over 1%| bad
```

Point at a box to see the recommendation behind it.

At 12 months a level of 1 to 10% needs a personal decision, for example in older people who tolerate the tablet well.
