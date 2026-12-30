---
title: 'Resting or exercise ECG for cardiovascular screening'
license: uspstf
diagram:
  summary: 'Choose how to approach screening ECGs according to baseline cardiovascular risk in adults without symptoms.'
  topic: 'Heart and circulation'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Cardiovascular disease' }, { name: 'Coronary heart disease' }]
  specialties: [General practice, Cardiology]
  systems: [Cardiovascular system]
  stages: [Screening]
  patients: [Adults]
  boxes:
    start: [uspstf-ecg-2018/scope]
    risk: [uspstf-ecg-2018/risk]
    level: [uspstf-ecg-2018/risk]
    no: [uspstf-ecg-2018/avoid]
    gap: [uspstf-ecg-2018/uncertain]
    discuss: [uspstf-ecg-2018/manage]
    manage: [uspstf-ecg-2018/manage]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Resting or exercise ECG for cardiovascular screening' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, select: ['TA98HEART:male:whole'], view: front }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
  - { from: 'box:no', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["No symptoms or diagnosed<br/>cardiovascular disease"] --> risk["Estimate baseline risk using<br/>traditional risk factors"]
  risk --> level{"Cardiovascular risk?"}
  level -->|Low| no(["Do not screen with resting<br/>or exercise ECG"])
  level -->|Intermediate or high| gap["Net benefit of ECG<br/>screening is uncertain"]
  gap --> discuss["Discuss possible invasive testing<br/>after an abnormal trace"]
  discuss -->|High risk| manage(["Manage risk factors intensively<br/>regardless of ECG findings"])
```

The statement uses a ten-year Framingham risk below 10% as an example of low risk. Risk categories vary by model. This advice does not concern an ECG ordered to assess symptoms.
