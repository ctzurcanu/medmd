---
title: 'High blood pressure: screening and confirmation'
license: uspstf
diagram:
  summary: Who is screened for high blood pressure, how often, and how a raised reading is confirmed.
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Hypertension, mesh: D006973 }]
  icd11: [{ code: BA00, title: Essential hypertension }]
  specialties: [General practice, Cardiology, Preventive medicine]
  systems: [Cardiovascular system]
  stages: [Screening, Diagnosis]
  patients: [Adults]
  boxes:
    start: [uspstf-htn-2021/screen]
    who: [uspstf-htn-2021/interval]
    yearly: [uspstf-htn-2021/interval]
    seldom: [uspstf-htn-2021/interval]
    raised: [uspstf-htn-2021/screen]
    confirm: [uspstf-htn-2021/confirm]
    diagnosis: [uspstf-htn-2021/confirm]
    again: [uspstf-htn-2021/interval]
    treat: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'High blood pressure: screening and confirmation' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brachial, label: Upper arm (biceps), latin: 'm. biceps brachii', select: ['TA98MAJORMUSCLE:A04.6.02.013'], view: front }
links:
  - { from: 'box:yearly', to: brachial, type: shown-on-body, note: 'The cuff goes round the upper arm' }
  - { from: 'box:seldom', to: brachial, type: shown-on-body, note: 'The cuff goes round the upper arm' }
---

```mermaid
flowchart TD
  start["Adult of 18 or older<br/>without known hypertension"] --> who{"40 or older, or at<br/>increased risk?"}
  who -->|yes| yearly["Measure in the office<br/>every year"]
  who -->|"no, and last reading normal"| seldom["Measure in the office<br/>every 3 to 5 years"]
  yearly --> raised{"Reading raised?"}
  seldom --> raised
  raised -->|no| again["Screen again<br/>at the same interval"]
  raised -->|yes| confirm["Measure outside the office:<br/>ambulatory or at home"]
  confirm --> diagnosis{"Hypertension<br/>confirmed?"}
  diagnosis -->|no| again
  diagnosis -->|yes| treat(["Starting treatment"])
  click treat "/diagrams/hypertension-starting-treatment"
```

Point at a box to see the recommendation behind it. The last box opens the next diagram.

**What counts as raised.** The Task Force does not set one threshold: it notes that organisations define hypertension from 130/80 to 140/90 mmHg or more. The diagram on treatment uses the thresholds of WHO.
