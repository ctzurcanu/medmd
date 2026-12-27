---
title: 'Born with one kidney'
license: cc-by-4.0
diagram:
  summary: 'Low, medium or high risk, and life with it.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Congenital solitary kidney' }]
  specialties: [Nephrology, Paediatrics]
  systems: [Urinary system]
  stages: [Follow-up]
  patients: [Children]
  boxes:
    start: [sinepe-solitary-2022/us, sinepe-solitary-2022/scin]
    prob: [sinepe-solitary-2022/high]
    high: [sinepe-solitary-2022/high]
    big: [sinepe-solitary-2022/low, sinepe-solitary-2022/med]
    low: [sinepe-solitary-2022/low]
    med: [sinepe-solitary-2022/med]
    life: [sinepe-solitary-2022/life, sinepe-solitary-2022/sport]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Born with one kidney' }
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
  start["One kidney: ultrasound<br/>after birth, urine test"] --> prob{"Protein in urine, high pressure<br/>or weak function?"}
  prob -->|yes| high["Kidney doctor,<br/>own plan"]
  prob -->|no| big{"Larger than usual,<br/>nothing else?"}
  big -->|yes| low["Ultrasound and urine yearly<br/>to age 3, then every 5 years"]
  big -->|no| med["Also creatinine; ultrasound<br/>every 3–5 years after age 3"]
  low --> life["Sport allowed; little salt; blood<br/>pressure every year, for life"]
  med --> life
  high --> life
```

Point at a box to see the recommendation behind it.

Avoid anti-inflammatory painkillers such as ibuprofen when possible (general knowledge).
