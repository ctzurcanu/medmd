---
title: 'High potassium: emergency'
license: za-ndoh
diagram:
  summary: 'Protect the heart, shift it, remove it.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hyperkalaemia' }]
  specialties: [Nephrology, Emergency medicine]
  systems: [Urinary system, Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-kidney/k1]
    ecg: [za-kidney/k1]
    ca: [za-kidney/k1]
    ins: [za-kidney/k2]
    rem: [za-kidney/k3]
    sev: [za-kidney/k3]
    dia: [za-kidney/k3]
    chk: [za-kidney/k3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'High potassium: emergency' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:ecg', to: heart, type: shown-on-body }
  - { from: 'box:dia', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Potassium above<br/>6.0 mmol/l: ECG"] --> ecg{"ECG changed?"}
  ecg -->|yes| ca["Calcium gluconate by vein;<br/>again after 5 minutes"]
  ecg -->|no| ins["Insulin with dextrose;<br/>salbutamol"]
  ca --> ins
  ins --> rem["Stop the cause;<br/>potassium binder"]
  rem --> sev{"Above 7 mmol/l or<br/>no urine?"}
  sev -->|yes| dia["Dialysis"]
  sev -->|no| chk["Repeat the test<br/>within hours"]
```

Point at a box to see the recommendation behind it.

Blood sugar is tested every hour for up to 6 hours. For lasting high potassium on heart medicines see [potassium and RAAS inhibitors](../hyperkalaemia-raas-inhibitors/).
