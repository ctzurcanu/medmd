---
title: 'Hyperosmolar hyperglycaemic state'
license: cc-by-nc-4.0
diagram:
  summary: 'Fluids first, insulin later, and a slow fall of the osmolality.'
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hyperglycaemic hyperosmolar nonketotic coma' }, { name: 'Diabetes mellitus, type 2' }]
  specialties: [Endocrinology, Emergency medicine, Internal medicine]
  systems: [Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [jbds-hhs-2022/dx]
    ket: [jbds-hhs-2022/mixed]
    mix: [jbds-hhs-2022/mixed]
    fluid: [jbds-hhs-2022/fluid, jbds-hhs-2022/noins, jbds-hhs-2022/k]
    check: [jbds-hhs-2022/rate]
    still: [jbds-hhs-2022/noins, jbds-hhs-2022/ins]
    go: [jbds-hhs-2022/rate]
    half: [jbds-hhs-2022/half]
    ins: [jbds-hhs-2022/ins]
    low: [jbds-hhs-2022/gluc]
    gluc: [jbds-hhs-2022/gluc]
    fin: [jbds-hhs-2022/sc]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Hyperosmolar hyperglycaemic state' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Very dry, osmolality 320 or more,<br/>glucose 30 mmol/l or more"] --> ket{"Ketones above 3 mmol/l<br/>and acidosis?"}
  ket -->|yes| mix["Mixed with ketoacidosis:<br/>insulin and fluids at once"]
  ket -->|no| fluid["0.9% saline with potassium,<br/>no insulin yet"]
  fluid --> check["Osmolality every hour:<br/>fall of 3 to 8 mOsm/kg"]
  check --> still{"Glucose and<br/>osmolality falling?"}
  still -->|yes| go["Continue"]
  still -->|osmolality has stopped| half["Change to<br/>0.45% saline"]
  still -->|glucose has stopped| ins["Insulin at<br/>0.05 units/kg/h"]
  ins --> low{"Glucose below<br/>14 mmol/l?"}
  low -->|yes| gluc["Add glucose<br/>5% or 10%"]
  gluc --> fin["Eating and drinking: insulin<br/>under the skin"]
```

Point at a box to see the recommendation behind it.

**Limits of safety:** glucose falls by no more than 5 mmol/l an hour and sodium by no more than 10 mmol/l in 24 hours. Falling faster risks cerebral oedema and osmotic demyelination.
