---
title: "Rescue PCI or planned transfer after fibrinolysis for STEMI"
license: cc-by-4.0
diagram:
  summary: "Use immediate danger signs and ST resolution to identify failed reperfusion and plan catheter treatment."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Myocardial infarction" }]
  specialties: [Cardiology, Emergency medicine]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [ar-stemi-reperfusion-2023/r09support, ar-stemi-reperfusion-2023/r09]
    danger: [ar-stemi-reperfusion-2023/r09support]
    rescue: [ar-stemi-reperfusion-2023/r09]
    repeat: [ar-stemi-reperfusion-2023/r10]
    ecg: [ar-stemi-reperfusion-2023/response]
    risk: [ar-stemi-reperfusion-2023/r11, ar-stemi-reperfusion-2023/r12]
    high: [ar-stemi-reperfusion-2023/r11]
    routine: [ar-stemi-reperfusion-2023/r12]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Rescue PCI or planned transfer after fibrinolysis for STEMI" }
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
  start["STEMI treated with fibrinolysis"] --> danger{"Circulatory or electrical instability<br/>or worsening ischaemia?"}
  danger -->|yes| rescue["Immediate referral<br/>for rescue PCI"]
  danger -->|no| ecg{"At 90 minutes from starting lysis,<br/>ST elevation down at least 50%?"}
  ecg -->|no| rescue
  rescue --> repeat["Do not repeat fibrinolysis"]
  ecg -->|yes| risk{"Any high-risk features<br/>in recommendation 11?"}
  risk -->|yes| high["Arrange transfer for PCI<br/>2–24 hours after lysis"]
  risk -->|no| routine["Transfer for PCI in the same<br/>2–24 hour window is suggested"]
```

Point at a box to see its supporting recommendation.

Argentina’s high-risk criteria include pulmonary oedema, shock, systolic pressure below 90 mmHg, extensive anterior infarction, new or presumed new left bundle branch block or severe ventricular dysfunction. Urgent rescue takes priority at any time. PCI means percutaneous coronary intervention.
