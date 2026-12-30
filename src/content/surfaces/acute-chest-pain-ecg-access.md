---
title: "ECG access for acute chest pain"
license: cc-by-4.0
diagram:
  summary: "Plan prompt electrocardiography and arrange immediate interpretation when a trained reader is off site."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Chest pain" }, { name: "Myocardial infarction" }]
  specialties: [Cardiology, Emergency medicine]
  systems: [Cardiovascular system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [ar-stemi-reperfusion-2023/triage, ar-stemi-reperfusion-2023/r01support]
    serious: [ar-stemi-reperfusion-2023/triage]
    ecg: [ar-stemi-reperfusion-2023/r01]
    reader: [ar-stemi-reperfusion-2023/r01support]
    local: [ar-stemi-reperfusion-2023/r01support]
    remote: [ar-stemi-reperfusion-2023/r01support]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "ECG access for acute chest pain" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, select: ['TA98HEART:male:whole'], view: front }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult presents with acute chest pain<br/>Prioritise emergency assessment"] --> serious["Consider acute coronary<br/>and aortic syndromes"]
  start --> ecg["Obtain a 12-lead ECG<br/>within 10 minutes"]
  ecg --> reader{"Trained reader<br/>immediately available on site?"}
  reader -->|yes| local["Interpret at once"]
  reader -->|no| remote["Get immediate remote<br/>interpretation support"]
```

Point at a box to see its supporting recommendation.

These are concurrent priorities in Argentina’s acute chest pain pathway. Atypical symptoms can occur with coronary disease. This chart covers access to an ECG, one element of emergency assessment.
