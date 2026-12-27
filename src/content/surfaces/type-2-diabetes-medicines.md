---
title: 'Type 2 diabetes: choosing medicines'
license: us-public-domain
diagram:
  summary: 'The heart and the kidneys decide.'
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Type 2 diabetes' }]
  specialties: [Endocrinology, General practice]
  systems: [Endocrine system, Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [va-diabetes-2023/edu, va-diabetes-2023/met]
    org: [va-diabetes-2023/cvd, va-diabetes-2023/hf, va-diabetes-2023/ckd]
    hf: [va-diabetes-2023/hf, va-diabetes-2023/even]
    ckd: [va-diabetes-2023/ckd, va-diabetes-2023/even]
    cvd: [va-diabetes-2023/cvd, va-diabetes-2023/even]
    gl: [va-diabetes-2023/most]
    more: [va-diabetes-2023/old]
    keep: [va-diabetes-2023/ind]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Type 2 diabetes: choosing medicines' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: pancreas, label: Pancreas, latin: 'pancreas', select: ['ZA:Pancreas'], view: front }
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:start', to: pancreas, type: shown-on-body }
  - { from: 'box:org', to: heart, type: shown-on-body }
  - { from: 'box:org', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Type 2 diabetes:<br/>education, activity,<br/>metformin if suitable"] --> org{"Heart, artery or<br/>kidney disease?"}
  org -->|heart failure| hf["SGLT2 inhibitor"]
  org -->|kidney disease| ckd["SGLT2 inhibitor, or<br/>GLP-1 agonist"]
  org -->|artery disease| cvd["GLP-1 agonist or<br/>SGLT2 inhibitor"]
  org -->|none| gl{"HbA1c above<br/>target?"}
  hf --> gl
  ckd --> gl
  cvd --> gl
  gl -->|yes| more["Add a drug that does not cause low<br/>sugar; insulin or sulfonylurea last"]
  gl -->|no| keep["Continue"]
```

Point at a box to see the recommendation behind it.

With heart, artery or kidney disease these medicines are advised also when HbA1c is already on target.
