---
title: 'Is it heart failure?'
license: cc-by-nc-4.0
diagram:
  summary: 'Natriuretic peptide, echocardiography and further tests.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Heart failure' }]
  specialties: [Cardiology, General practice]
  systems: [Cardiovascular system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: none
    bnp: [kshf-2023-diagnosis/bnp, kshf-2023-diagnosis/cut]
    low: [kshf-2023-diagnosis/cut]
    echo: [kshf-2023-diagnosis/echo]
    poor: [kshf-2023-diagnosis/cmr]
    ef: none
    red: none
    pres: [kshf-2023-diagnosis/pef]
    cause: [kshf-2023-diagnosis/angio, kshf-2023-diagnosis/cmr]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Is it heart failure?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected<br/>heart failure"] --> bnp{"BNP 35 or more, or<br/>NT-proBNP 125 or more?"}
  bnp -->|no| low["Heart failure is<br/>very unlikely"]
  bnp -->|yes| echo["Echocardiography"]
  echo -->|poor images| poor["Cardiac MRI"]
  echo --> ef{"Ejection fraction?"}
  poor --> ef
  ef -->|reduced| red["Heart failure with<br/>reduced ejection fraction"]
  ef -->|preserved| pres["If still uncertain: exercise echo<br/>or invasive tests"]
  red --> cause["Look for the cause; angiography<br/>if angina persists"]
  pres --> cause
```

Point at a box to see the recommendation behind it.

Values are in pg/mL and are for people who are not acutely ill. In the emergency room the limits are 100 for BNP and 300 for NT-proBNP. Next: [treating heart failure](../heart-failure-reduced/).
