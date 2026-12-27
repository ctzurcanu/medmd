---
title: 'High calcium in the blood'
license: za-ndoh
diagram:
  summary: 'Fluid first; parathyroid hormone points to the cause.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hypercalcaemia' }]
  specialties: [Endocrinology, Internal medicine]
  systems: [Endocrine system, Urinary system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-endo/c1]
    sym: [za-endo/c2]
    sal: [za-endo/c2]
    hi: [za-endo/c3]
    zol: [za-endo/c3]
    pth: [za-endo/c1]
    para: none
    can: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'High calcium in the blood' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:sal', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Calcium high after correction:<br/>measure parathyroid hormone"] --> sym{"Thirsty, confused,<br/>or above 3 mmol/l?"}
  sym -->|yes| sal["Saline 4–6 litres<br/>in 24 hours"]
  sal --> hi{"Still high?"}
  hi -->|yes| zol["Zoledronic acid 4 mg"]
  hi -->|no| pth{"Parathyroid<br/>hormone?"}
  zol --> pth
  sym -->|no| pth
  pth -->|high or normal| para["Overactive<br/>parathyroid"]
  pth -->|low| can["Look for cancer,<br/>vitamin D, sarcoid"]
```

Point at a box to see the recommendation behind it.

The amount of saline is smaller in heart or kidney failure. The last step is general knowledge.
