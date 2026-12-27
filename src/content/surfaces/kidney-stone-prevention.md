---
title: 'Preventing kidney stones'
license: cc-by-4.0
diagram:
  summary: 'Who needs tests, what to drink and eat, and when a medicine helps.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Kidney stones' }]
  specialties: [Nephrology, General practice, Nutrition]
  systems: [Urinary system]
  stages: [Prevention]
  patients: [Adults]
  boxes:
    start: none
    all: [sbn-stones-2025/fluid, sbn-stones-2025/diet, sbn-stones-2025/dash]
    risk: [sbn-stones-2025/eval]
    no: [sbn-stones-2025/fluid]
    eval: [sbn-stones-2025/eval]
    res: none
    cal: [sbn-stones-2025/thz, sbn-stones-2025/diet]
    rest: [sbn-stones-2025/diet, sbn-stones-2025/dash]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventing kidney stones' }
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
  start["After a kidney stone"] --> all["Drink for 2.5 to 3 litres of urine;<br/>normal calcium, less salt,<br/>more fruit and vegetables"]
  all --> risk{"Recurrent, or<br/>high risk?"}
  risk -->|no| no["Keep to<br/>this advice"]
  risk -->|yes| eval["Metabolic evaluation with<br/>24-hour urine"]
  eval --> res{"Main finding?"}
  res -->|high urinary calcium| cal["Thiazide if diet and<br/>fluids are not enough"]
  res -->|something else| rest["Diet matched<br/>to the finding"]
```

Point at a box to see the recommendation behind it.

Low-calcium diets are not advised. A recent trial has questioned the effect of thiazides, which the guideline discusses.
