---
title: 'Depression in adults: first treatment'
license: cc-by-4.0
diagram:
  summary: 'The first treatment by severity and safety risk.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Major depressive disorder' }]
  specialties: [Psychiatry, General practice, Psychology]
  systems: [Mental health]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    life: [canmat-depression-2023/ect]
    ect: [canmat-depression-2023/ect]
    psy: [canmat-depression-2023/psy]
    anti: [canmat-depression-2023/psy]
    sev: [canmat-depression-2023/mild, canmat-depression-2023/mod, canmat-depression-2023/sev]
    mild: [canmat-depression-2023/mild]
    mod: [canmat-depression-2023/mod]
    both: [canmat-depression-2023/sev]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Depression in adults: first treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Major depressive episode"] --> life{"Life in danger?"}
  life -->|yes| ect["Consider electroconvulsive<br/>therapy first"]
  life -->|no| psy{"Psychotic<br/>symptoms?"}
  psy -->|yes| anti["Antidepressant with an<br/>atypical antipsychotic"]
  psy -->|no| sev{"Severity and<br/>safety risk?"}
  sev -->|mild, low| mild["Psychotherapy preferred;<br/>exercise or guided digital<br/>help may be considered"]
  sev -->|moderate| mod["Psychotherapy or<br/>antidepressant, by<br/>preference"]
  sev -->|severe, high| both["Antidepressant and<br/>psychotherapy together"]
```

Point at a box to see the recommendation behind it.

Someone in immediate danger needs emergency help at once. What comes next is in [the following steps](../depression-next-steps/).
