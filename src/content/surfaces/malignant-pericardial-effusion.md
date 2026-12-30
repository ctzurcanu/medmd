---
title: "Large symptomatic malignant pericardial effusion"
license: nci-text
diagram:
  summary: "Consider the goals of care and recognise when tamponade calls for immediate drainage."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Malignant pericardial effusion" }, { name: "Cardiac tamponade" }]
  specialties: [Cardiology, Oncology, Palliative care]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-cardiopulmonary-hp/pericardial-goals]
    goals: [nci-cardiopulmonary-hp/pericardial-goals]
    comfort: [nci-cardiopulmonary-hp/pericardial-goals]
    acute: [nci-cardiopulmonary-hp/pericardial-drain]
    drain: [nci-cardiopulmonary-hp/pericardial-drain]
    urgent: [nci-cardiopulmonary-hp/pericardial-emergency]
    catheter: [nci-cardiopulmonary-hp/pericardial-catheter]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Large symptomatic malignant pericardial effusion" }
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
  start["Large symptomatic malignant<br/>pericardial effusion"] --> goals{"Drainage consistent<br/>with care goals?"}
  goals -->|no| comfort["Conservative care focused<br/>on comfort"]
  goals -->|yes| acute{"Acute tamponade?"}
  acute -->|yes| urgent["Urgent echo-guided<br/>pericardiocentesis"]
  acute -->|no| drain["Arrange drainage"]
  urgent --> catheter["Plan catheter drainage<br/>to reduce rapid recurrence"]
  drain --> catheter
```

Point at a box to see its supporting recommendation.

This concerns advanced cancer and known goals of care. It does not describe treatment of [traumatic tamponade](../trauma-cardiac-tamponade/).
