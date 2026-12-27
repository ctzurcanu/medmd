---
title: 'Thyroid storm'
license: cc-by-4.0
diagram:
  summary: 'Recognising it and the order of the medicines.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Thyroid storm' }, { name: 'Thyrotoxicosis' }]
  specialties: [Endocrinology, Emergency medicine, Intensive care]
  systems: [Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [thyroid-storm-2026/score]
    sc: [thyroid-storm-2026/score]
    other: [thyroid-storm-2026/score]
    icu: [thyroid-storm-2026/icu, thyroid-storm-2026/noasp]
    bb: [thyroid-storm-2026/bb]
    atd: [thyroid-storm-2026/atd]
    hc: [thyroid-storm-2026/hc]
    iod: [thyroid-storm-2026/iod]
    better: [thyroid-storm-2026/esc]
    esc: [thyroid-storm-2026/esc, thyroid-storm-2026/chol]
    pex: [thyroid-storm-2026/pex]
    long: [thyroid-storm-2026/def]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Thyroid storm' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Severe thyrotoxicosis with fever,<br/>confusion or heart failure"] --> sc{"Storm likely, by judgement<br/>and score?"}
  sc -->|no| other["Treat as thyrotoxicosis,<br/>watch closely"]
  sc -->|yes| icu["High-dependency or<br/>intensive care; no aspirin"]
  icu --> atd["High-dose<br/>antithyroid drug"]
  icu --> bb["Propranolol if the<br/>circulation is stable"]
  icu --> hc["Hydrocortisone 100 mg,<br/>then 50 mg four times a day"]
  atd -->|1 hour or more later| iod["Iodine, if used"]
  iod --> better{"Improving?"}
  bb --> better
  hc --> better
  better -->|no| esc["Check doses, absorption and triggers;<br/>add cholestyramine"]
  esc -->|refractory| pex["Consider plasma<br/>exchange"]
  better -->|yes| long["Lower the dose, then decide<br/>on long-term treatment"]
```

Point at a box to see the recommendation behind it.

Iodine is unlikely to help when the hormone leaks from an inflamed thyroid. In heart failure, choose and dose beta-blockers with great care.
