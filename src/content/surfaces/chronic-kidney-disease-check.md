---
title: 'Chronic kidney disease: finding it and referring'
license: us-public-domain
diagram:
  summary: 'Two tests, three months, and who needs a specialist.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chronic kidney disease' }]
  specialties: [Nephrology, General practice]
  systems: [Urinary system]
  stages: [Screening, Diagnosis]
  patients: [Adults]
  boxes:
    start: [va-ckd-2025/who]
    ab: [va-ckd-2025/crit]
    ok: [va-ckd-2025/who]
    rep: [va-ckd-2025/crit, va-ckd-2025/cys]
    acute: [va-ckd-2025/crit]
    ref: [va-ckd-2025/ref, va-ckd-2025/kf]
    spec: [va-ckd-2025/ref, va-ckd-2025/pic]
    gp: [va-ckd-2025/mon]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Chronic kidney disease: finding it and referring' }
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
  start["Over 60, diabetes, high blood pressure<br/>or heart disease: eGFR and<br/>urine albumin"] --> ab{"eGFR under 60 or<br/>albumin 30 mg/g or more?"}
  ab -->|no| ok["Test again<br/>from time to time"]
  ab -->|yes| rep{"Still so after<br/>3 months?"}
  rep -->|no| acute["Not chronic kidney<br/>disease"]
  rep -->|yes| ref{"eGFR under 30, fast fall, heavy albumin,<br/>under 45 or cause unclear?"}
  ref -->|yes| spec["Kidney specialist"]
  ref -->|no| gp["Treat in primary care;<br/>test at least yearly"]
```

Point at a box to see the recommendation behind it.

For a sudden fall in kidney function, see [acute kidney injury](../acute-kidney-injury/). Treatment is in [slowing chronic kidney disease](../chronic-kidney-disease-treatment/).
