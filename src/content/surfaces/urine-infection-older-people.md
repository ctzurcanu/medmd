---
title: 'Urine infection in older people'
license: ogl-3.0
diagram:
  summary: 'Symptoms decide, not the dipstick, over the age of 65.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Urinary tract infection' }]
  specialties: [General practice, Geriatrics]
  systems: [Urinary system]
  stages: [Diagnosis, Treatment]
  patients: [Older adults]
  boxes:
    start: [ukhsa-uti-2025/dip]
    sep: [ukhsa-uti-2025/sep]
    now: [ukhsa-uti-2025/sep, ukhsa-uti-2025/cul]
    sym: [ukhsa-uti-2025/old]
    tx: [ukhsa-uti-2025/cul]
    oth: [ukhsa-uti-2025/oth]
    net: [ukhsa-uti-2025/net]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Urine infection in older people' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:sym', to: bladder, type: shown-on-body }
  - { from: 'box:sep', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Over 65, no catheter,<br/>possible urine infection:<br/>no dipstick"] --> sep{"Signs of sepsis or<br/>pyelonephritis?"}
  sep -->|yes| now["Culture, then<br/>antibiotics at once"]
  sep -->|no| sym{"New pain passing urine,<br/>or 2 other signs?"}
  sym -->|yes| tx["Culture, then antibiotics<br/>by local resistance"]
  sym -->|no| oth["Look for other infections<br/>and causes of delirium"]
  tx --> net["Safety advice; review if<br/>no improvement"]
  oth --> net
```

Point at a box to see the recommendation behind it.

The other signs are fever, new frequency or urgency, new incontinence, new delirium or decline, pain above the pubic bone, and visible blood in the urine.
