---
title: 'Too little parathyroid hormone'
license: cc-by-4.0
diagram:
  summary: 'After thyroid surgery, or from birth.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hypoparathyroidism' }]
  specialties: [Endocrinology]
  systems: [Endocrine system, Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [hypopara-2018/dx, hypopara-2018/low]
    sev: [hypopara-2018/dx]
    iv: [hypopara-2018/dx]
    mg: [hypopara-2018/mg]
    fixm: [hypopara-2018/mg]
    tr: [hypopara-2018/tr]
    chk: none
    ok: [hypopara-2018/pth]
    pth: [hypopara-2018/pth]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Too little parathyroid hormone' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Tingling, cramps, low calcium,<br/>PTH low or not raised"] --> sev{"Spasms, seizure or<br/>long QT?"}
  sev -->|yes| iv["Calcium into a vein<br/>with a monitor"]
  sev -->|no| mg{"Magnesium<br/>low?"}
  iv --> mg
  mg -->|yes| fixm["Correct<br/>magnesium"]
  mg -->|no| tr["Calcium and<br/>calcitriol by mouth"]
  fixm --> tr
  tr --> chk["Calcium just below or at the lower<br/>end of normal; urine calcium"]
  chk --> ok{"Stable, with<br/>usual doses?"}
  ok -->|no| pth["Consider replacing<br/>the hormone"]
```

Point at a box to see the recommendation behind it.

The aim for calcium and the emergency treatment are general knowledge. For low calcium in hospital see [low calcium](../low-calcium/).
