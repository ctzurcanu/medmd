---
title: 'Contrast dye and weak kidneys'
license: us-public-domain
diagram:
  summary: 'Protecting the kidneys before a scan.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chronic kidney disease' }, { name: 'Contrast-associated kidney injury' }]
  specialties: [Nephrology, Radiology]
  systems: [Urinary system]
  stages: [Prevention]
  patients: [Adults]
  boxes:
    start: none
    risk: [va-ckd-2025/cv]
    iv: [va-ckd-2025/cv]
    no: [va-ckd-2025/cv]
    nac: [va-ckd-2025/nac]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Contrast dye and weak kidneys' }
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
  start["Iodinated contrast planned in<br/>chronic kidney disease"] --> risk{"High risk of<br/>kidney injury?"}
  risk -->|yes| iv["Isotonic fluid<br/>by vein"]
  risk -->|no| no["No special fluid"]
  iv --> nac["No acetylcysteine: it<br/>does not help"]
```

Point at a box to see the recommendation behind it.

The guideline does not put one number on high risk in the part that was read.
