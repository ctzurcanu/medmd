---
title: 'Vancomycin: dose and blood levels'
license: cc-by-4.0
diagram:
  summary: 'Enough for the germ, not too much for the kidney.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'MRSA infection' }]
  specialties: [Infectious diseases, Pharmacology]
  systems: [Urinary system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [jsc-vanco-2022/load]
    kid: [jsc-vanco-2022/soft]
    calc: [jsc-vanco-2022/soft]
    std: [jsc-vanco-2022/main]
    lev: [jsc-vanco-2022/day]
    auc: [jsc-vanco-2022/auc]
    up: [jsc-vanco-2022/auc]
    on: [jsc-vanco-2022/auc]
    down: [jsc-vanco-2022/auc]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Vancomycin: dose and blood levels' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:kid', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Serious infection: loading<br/>dose 25–30 mg/kg"] --> kid{"Weak<br/>kidneys?"}
  kid -->|yes| calc["Dose with<br/>software"]
  kid -->|no| std["15–20 mg/kg<br/>twice a day"]
  calc --> lev["Blood level on day 2<br/>when risk is high"]
  std --> lev
  lev --> auc{"AUC over<br/>24 hours?"}
  auc -->|under 400| up["More"]
  auc -->|400–600| on["Go on; creatinine<br/>regularly"]
  auc -->|over 600| down["Less"]
  up --> lev
  down --> lev
```

Point at a box to see the recommendation behind it.

Give it slowly: a fast drip brings a red, itching upper body (general knowledge).
