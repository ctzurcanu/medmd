---
title: "Reperfusion decisions for an ambulance team diagnosing STEMI"
license: cc-by-4.0
diagram:
  summary: "Check the time to primary PCI and choose the transfer route when an eligible patient needs fibrinolysis before reaching a catheter laboratory."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Myocardial infarction" }]
  specialties: [Cardiology, Emergency medicine]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [ar-stemi-reperfusion-2023/r03]
    timely: [ar-stemi-reperfusion-2023/r04]
    primary: [ar-stemi-reperfusion-2023/r04]
    eligible: [ar-stemi-reperfusion-2023/absolute, ar-stemi-reperfusion-2023/relative]
    drug: [ar-stemi-reperfusion-2023/r07, ar-stemi-reperfusion-2023/r08]
    treat: [ar-stemi-reperfusion-2023/r07]
    transfer: [ar-stemi-reperfusion-2023/r07]
    nearby: [ar-stemi-reperfusion-2023/r08]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reperfusion decisions for an ambulance team diagnosing STEMI" }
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
  start["Mobile emergency team confirms STEMI<br/>within 12 hours of symptom onset"] --> timely{"Primary PCI assured in under<br/>120 minutes from diagnosis?"}
  timely -->|yes| primary["Prioritise primary PCI"]
  timely -->|no| eligible["Check fibrinolysis eligibility<br/>through the emergency network"]
  eligible -->|eligible| drug{"Tenecteplase available to<br/>the trained team?"}
  drug -->|yes| treat["Immediate prehospital<br/>tenecteplase per protocol"]
  treat --> transfer["Transfer to a catheterisation centre"]
  drug -->|no| nearby["Transfer to the nearest centre<br/>able to provide fibrinolysis"]
```

Point at a box to see its supporting recommendation.

Argentina’s recommendations assume an activated emergency network. Before any lytic treatment, [check contraindications](../stemi-fibrinolysis-eligibility/) and follow local emergency protocols. PCI means percutaneous coronary intervention.
