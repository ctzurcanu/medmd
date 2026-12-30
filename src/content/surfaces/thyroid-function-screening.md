---
title: 'Thyroid function screening in adults'
license: uspstf
diagram:
  summary: 'How uncertainty about testing adults without symptoms differs from the follow-up of an abnormal thyroid-stimulating hormone result.'
  topic: 'Hormones'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Thyroid dysfunction' }, { name: 'Hypothyroidism' }, { name: 'Hyperthyroidism' }]
  specialties: [General practice, Endocrinology]
  systems: [Endocrine system]
  stages: [Screening, Follow-up]
  patients: [Adults]
  boxes:
    start: [uspstf-thyroid-function-2015/scope]
    screening: [uspstf-thyroid-function-2015/screen]
    result: [uspstf-thyroid-function-2015/repeat]
    normal: [uspstf-thyroid-function-2015/repeat]
    marked: [uspstf-thyroid-function-2015/marked]
    assess: [uspstf-thyroid-function-2015/marked]
    repeat: [uspstf-thyroid-function-2015/repeat]
    test: [uspstf-thyroid-function-2015/t4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Thyroid function screening in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Nonpregnant adult without symptoms"] --> screening["Benefit versus harm of<br/>routine screening is uncertain"]
  screening -->|If tested| result{"Abnormal serum TSH?"}
  result -->|No| normal(["No abnormal TSH to confirm"])
  result -->|Yes| marked{"Marked abnormality or<br/>new symptoms?"}
  marked -->|Yes| assess(["Assess promptly rather than<br/>waiting for routine retesting"])
  marked -->|No| repeat["Repeat TSH over 3 to 6 months<br/>to check for persistence"]
  repeat -->|Still abnormal| test(["Check thyroxine and interpret<br/>both values in context"])
```

TSH means thyroid-stimulating hormone. The review flags values above 10 or below 0.1 mIU/L as exceptions to routine observation. See [underactive thyroid](../underactive-thyroid/) and [overactive thyroid](../overactive-thyroid/) for evaluation.
