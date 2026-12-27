---
title: 'Tumour lysis syndrome'
license: za-ndoh
diagram:
  summary: 'Salts released by dying cancer cells.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Tumour lysis syndrome' }]
  specialties: [Oncology, Emergency medicine]
  systems: [Urinary system, Blood]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-onc/t1]
    fl: [za-onc/t2]
    allo: [za-onc/t3]
    over: [za-onc/t4]
    spec: [za-onc/t4]
    pot: [za-onc/t1]
    k: [za-onc/t1]
    mon: [za-onc/t2, za-onc/t4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Tumour lysis syndrome' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:start', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cancer with high potassium, phosphate,<br/>uric acid, or failing kidneys"] --> pot{"High potassium or<br/>low calcium?"}
  pot -->|yes| k["Treat it<br/>first"]
  pot -->|no| over{"Fluid overload or<br/>high sodium?"}
  k --> over
  over -->|yes| spec["Specialist now"]
  over -->|no| fl["Plenty of fluid<br/>by vein"]
  fl --> allo["Allopurinol, less with<br/>poor kidneys"]
  allo --> mon["Watch urine and salts;<br/>move to a cancer unit"]
```

Point at a box to see the recommendation behind it.

See [high potassium](../high-potassium/) and [low calcium](../low-calcium/).
