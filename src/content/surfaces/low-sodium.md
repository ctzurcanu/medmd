---
title: 'Low sodium in the blood'
license: cc-by-4.0
diagram:
  summary: 'Fast enough for the brain, slow enough to be safe.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hyponatraemia' }]
  specialties: [Nephrology, Endocrinology, Emergency medicine]
  systems: [Urinary system, Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    sev: [hyponat-2023/sev]
    sal: [hyponat-2023/sev]
    cause: none
    risk: [hyponat-2023/high, hyponat-2023/max]
    eight: [hyponat-2023/high]
    ten: [hyponat-2023/max]
    fast: [hyponat-2023/re]
    down: [hyponat-2023/re, hyponat-2023/dd]
    go: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Low sodium in the blood' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:sev', to: brain, type: shown-on-body }
  - { from: 'box:start', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Sodium low: repeat,<br/>glucose, urine tests"] --> sev{"Seizure, coma or<br/>vomiting?"}
  sev -->|yes| sal["Strong saline by vein:<br/>4–6 mmol/l up in hours"]
  sev -->|no| cause["Find the cause; stop<br/>guilty medicines"]
  sal --> risk{"105 or less, alcohol, liver disease,<br/>low potassium?"}
  cause --> risk
  risk -->|yes| eight["At most 8 mmol/l<br/>in 24 hours"]
  risk -->|no| ten["At most 10 mmol/l<br/>in 24 hours"]
  eight --> fast{"Rising<br/>too fast?"}
  ten --> fast
  fast -->|yes| down["Desmopressin or water;<br/>lower it again"]
  fast -->|no| go["Test every<br/>few hours"]
```

Point at a box to see the recommendation behind it.

Rising too fast can damage the brain days later (osmotic demyelination).
