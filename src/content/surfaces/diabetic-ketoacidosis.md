---
title: 'Diabetic ketoacidosis in adults'
license: cc-by-4.0
diagram:
  summary: 'The three signs, then fluids, potassium, insulin and the way back to injections.'
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Diabetic ketoacidosis' }]
  specialties: [Endocrinology, Emergency medicine, Intensive care]
  systems: [Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [hyperglycaemic-crises-2024/dx]
    fluid: [hyperglycaemic-crises-2024/fluid]
    k: [hyperglycaemic-crises-2024/klow]
    wait: [hyperglycaemic-crises-2024/klow]
    ins: [hyperglycaemic-crises-2024/ins, hyperglycaemic-crises-2024/k]
    mon: [hyperglycaemic-crises-2024/mon, hyperglycaemic-crises-2024/bic]
    low: [hyperglycaemic-crises-2024/dex]
    dex: [hyperglycaemic-crises-2024/dex]
    res: [hyperglycaemic-crises-2024/res]
    over: [hyperglycaemic-crises-2024/over]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Diabetic ketoacidosis in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Diabetes or glucose 11.1 mmol/l or more,<br/>ketones and acidosis"] --> fluid["Crystalloid, 500 to 1000 ml<br/>an hour for 2 to 4 hours"]
  fluid --> k{"Potassium below<br/>3.5 mmol/l?"}
  k -->|yes| wait["Potassium first;<br/>insulin waits"]
  wait --> ins
  k -->|no| ins["Insulin 0.1 U/kg an hour;<br/>potassium once below 5.0"]
  ins --> mon["Glucose every 1 to 2 hours,<br/>other tests every 4"]
  mon --> low{"Glucose below<br/>13.9 mmol/l?"}
  low -->|yes| dex["Add dextrose, insulin<br/>down to 0.05 U/kg"]
  low -->|no| mon
  dex --> res{"Ketones below 0.6 and<br/>acidosis gone?"}
  res -->|no| mon
  res -->|yes| over["Insulin under the skin 1 to 2 hours<br/>before stopping the infusion"]
```

Point at a box to see the recommendation behind it.

**With normal glucose** (for example with SGLT2 inhibitors), dextrose is given from the start. Bicarbonate is considered only below pH 7.0.
