---
title: 'Type 2 diabetes: which HbA1c target?'
license: us-public-domain
diagram:
  summary: 'A range that fits the person.'
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Type 2 diabetes' }]
  specialties: [Endocrinology, General practice]
  systems: [Endocrine system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [va-diabetes-2023/ind, va-diabetes-2023/edu]
    life: [va-diabetes-2023/tab]
    hi: [va-diabetes-2023/tab]
    dam: [va-diabetes-2023/tab]
    lo: [va-diabetes-2023/tab]
    mid: [va-diabetes-2023/most, va-diabetes-2023/tab]
    hy: [va-diabetes-2023/hyp]
    up: [va-diabetes-2023/hyp, va-diabetes-2023/cgm]
    keep: [va-diabetes-2023/most]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Type 2 diabetes: which HbA1c target?' }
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
  start["Type 2 diabetes:<br/>agree on a range"] --> life{"Other illnesses and<br/>life expectancy?"}
  life -->|under 5 years| hi["8.0–9.0%"]
  life -->|serious illness,<br/>5–10 years| mid["7.0–8.5%"]
  life -->|healthy, over<br/>10–15 years| dam{"Damage to eyes, kidneys<br/>or nerves?"}
  dam -->|none or mild| lo["6.0–7.0%"]
  dam -->|moderate or more| mid
  lo --> hy{"Low blood<br/>sugars?"}
  mid --> hy
  hi --> hy
  hy -->|yes| up["Raise the target or<br/>change the medicine"]
  hy -->|no| keep["Keep the range"]
```

Point at a box to see the recommendation behind it.

In mmol/mol: 6.0% is 42, 7.0% is 53, 8.5% is 69 and 9.0% is 75.
