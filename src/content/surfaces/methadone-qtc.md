---
title: 'Methadone and a prolonged QT interval'
license: samhsa
diagram:
  summary: 'Use cardiac risk factors and a corrected QT interval to decide whether to start methadone or modify existing treatment.'
  topic: 'Mental health and substance use'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Opioid use disorder' }, { name: 'Long QT syndrome' }]
  specialties: [Addiction medicine, Cardiology]
  systems: [Cardiovascular system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [samhsa-tip63-2021/methadone-qtc-risks]
    risk: [samhsa-tip63-2021/methadone-qtc-ecg]
    ecg: [samhsa-tip63-2021/methadone-qtc-ecg]
    local: [samhsa-tip63-2021/methadone-qtc-ecg]
    qt: [samhsa-tip63-2021/methadone-qtc-middle, samhsa-tip63-2021/methadone-qtc-new]
    follow: [samhsa-tip63-2021/methadone-qtc-ecg]
    modify: [samhsa-tip63-2021/methadone-qtc-middle]
    treatment: [samhsa-tip63-2021/methadone-qtc-new, samhsa-tip63-2021/methadone-qtc-current]
    no: [samhsa-tip63-2021/methadone-qtc-new]
    review: [samhsa-tip63-2021/methadone-qtc-current]
    repeat: [samhsa-tip63-2021/methadone-qtc-current]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Methadone and a prolonged QT interval' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, select: ['TA98HEART:male:whole'], view: front }
links:
  - { from: 'box:ecg', to: heart, type: shown-on-body }
  - { from: 'box:qt', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Review cardiac history, medicines,<br/>stimulant use and electrolytes"] --> risk{"Significant QT risk?"}
  risk -->|Yes| ecg["Obtain ECG at entry and<br/>repeat within 30 days"]
  risk -->|No| local(["Use the programme's<br/>cardiac monitoring plan"])
  ecg --> qt{"QTc in milliseconds?"}
  qt -->|Below 450| follow(["Continue planned monitoring"])
  qt -->|450 to 500| modify(["Review benefits and harms<br/>and address reversible risks"])
  qt -->|Above 500| treatment{"Taking methadone?"}
  treatment -->|No| no(["Do not initiate methadone"])
  treatment -->|Yes| review["Review dose and interacting drugs,<br/>correct risks and consider a switch"]
  review --> repeat(["Repeat the ECG"])
```

QTc is the QT interval corrected for heart rate. The panel describes a risk-based approach, including annual ECGs and additional checks above 120 mg daily. Review an already known prolonged QTc even if the patient reports no other risk factors.
