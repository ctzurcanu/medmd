---
title: 'Depression in adults: after starting an antidepressant'
license: cc-by-4.0
diagram:
  summary: 'What to do at 4 weeks, and how long to continue.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Major depressive disorder' }]
  specialties: [Psychiatry, General practice]
  systems: [Mental health]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: none
    four: [canmat-depression-2023/early]
    tol: [canmat-depression-2023/early]
    dose: [canmat-depression-2023/early]
    sw: [canmat-depression-2023/early]
    resp: [canmat-depression-2023/adj, canmat-depression-2023/psyadd]
    adj: [canmat-depression-2023/adj, canmat-depression-2023/psyadd]
    neuro: [canmat-depression-2023/neuro]
    rem: [canmat-depression-2023/main]
    risk: [canmat-depression-2023/main, canmat-depression-2023/long]
    long: [canmat-depression-2023/long]
    std: [canmat-depression-2023/main]
    taper: [canmat-depression-2023/taper]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Depression in adults: after starting an antidepressant' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Antidepressant started"] --> four{"Better by<br/>4 weeks?"}
  four -->|no| tol{"Tolerated?"}
  tol -->|yes| dose["Raise the dose"]
  tol -->|no| sw["Switch the<br/>antidepressant"]
  dose --> resp{"Remission?"}
  sw --> resp
  four -->|yes| resp
  resp -->|no| adj["Add a second medicine early;<br/>consider psychotherapy"]
  adj -->|still no| neuro["Consider<br/>neuromodulation"]
  resp -->|yes| rem["Continue treatment"]
  rem --> risk{"Risk factors for<br/>recurrence?"}
  risk -->|yes| long["2 years<br/>or more"]
  risk -->|no| std["6 to 12 months"]
  long --> taper["Then taper over<br/>weeks or months"]
  std --> taper
```

Point at a box to see the recommendation behind it.

See also [the first treatment](../depression-first-treatment/).
