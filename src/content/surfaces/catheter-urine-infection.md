---
title: 'Urine infection with a catheter'
license: ogl-3.0
diagram:
  summary: 'When to treat, and what to do with the catheter.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Urinary tract infection' }, { name: 'Urinary catheter' }]
  specialties: [General practice, Urology]
  systems: [Urinary system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [ukhsa-uti-2025/dip]
    sep: [ukhsa-uti-2025/sep]
    now: [ukhsa-uti-2025/sep]
    sym: [ukhsa-uti-2025/cat]
    chg: [ukhsa-uti-2025/chg]
    tx: [ukhsa-uti-2025/cul]
    oth: [ukhsa-uti-2025/oth]
    net: [ukhsa-uti-2025/net]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Urine infection with a catheter' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:chg', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Catheter and possible<br/>urine infection:<br/>no dipstick"] --> sep{"Signs of sepsis or<br/>pyelonephritis?"}
  sep -->|yes| now["Culture, then<br/>antibiotics at once"]
  sep -->|no| sym{"Fever, new delirium, pain above<br/>the pubic bone or blood?"}
  sym -->|yes| tx["Culture, then<br/>antibiotics"]
  tx --> chg["In place over 7 days:<br/>consider changing or removing it"]
  sym -->|no| oth["Look for<br/>other causes"]
  chg --> net["Safety advice; review if<br/>no improvement"]
  oth --> net
```

Point at a box to see the recommendation behind it.

Changing the catheter does not delay the antibiotics.
