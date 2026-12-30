---
title: 'Thyroid cancer screening'
license: uspstf
diagram:
  summary: 'Separate an examination prompted by neck symptoms or increased cancer risk from screening in an asymptomatic adult.'
  topic: 'Cancer'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Thyroid cancer' }, { name: 'Thyroid nodule' }]
  specialties: [General practice, Endocrinology]
  systems: [Endocrine system]
  stages: [Screening]
  patients: [Adults]
  boxes:
    start: [uspstf-thyroid-cancer-2017/scope]
    signs: [uspstf-thyroid-cancer-2017/scope]
    assess: [uspstf-thyroid-cancer-2017/scope]
    risk: [uspstf-thyroid-cancer-2017/risk]
    separate: [uspstf-thyroid-cancer-2017/risk]
    avoid: [uspstf-thyroid-cancer-2017/avoid]
    harm: [uspstf-thyroid-cancer-2017/harm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Thyroid cancer screening' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Adult considering a thyroid check"] --> signs{"Neck lump, throat symptoms<br/>or reason for examination?"}
  signs -->|Yes| assess(["Assess the clinical finding"])
  signs -->|No| risk{"High-risk radiation history,<br/>inherited syndrome or affected<br/>first-degree relative?"}
  risk -->|Yes| separate(["Assess increased risk separately"])
  risk -->|No| avoid["Do not screen by neck<br/>palpation or ultrasound"]
  avoid --> harm(["Explain overdiagnosis and<br/>risks of unnecessary treatment"])
```

Prior head or neck irradiation in childhood is a relevant exposure. A [thyroid nodule](../thyroid-nodule/) found during care requires a different assessment. Blood tests for thyroid function answer a separate question.
