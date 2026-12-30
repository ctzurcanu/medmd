---
title: "When does a traumatic haemothorax need surgery?"
license: us-government-work
diagram:
  summary: "Assess initial drain output, continued bleeding and transfusion requirements."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Traumatic haemothorax" }]
  specialties: [Emergency medicine, Cardiothoracic surgery]
  systems: [Respiratory system, Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [jts-chest-trauma-2018/p8-drain]
    volume: [jts-chest-trauma-2018/p8-surgery]
    surgery: [jts-chest-trauma-2018/p8-surgery]
    ongoing: [jts-chest-trauma-2018/p8-surgery]
    resuscitate: [jts-chest-trauma-2018/p9-major]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When does a traumatic haemothorax need surgery?" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult with traumatic haemothorax<br/>after chest drain placement"] --> volume{"At least 1,500 mL of<br/>blood immediately?"}
  volume -->|yes| surgery["Urgent thoracotomy indicated"]
  volume -->|no| ongoing{"Significant bleeding continues<br/>or transfusions still needed?"}
  ongoing -->|yes| surgery
  start -->|massive haemothorax| resuscitate["Resuscitate and activate massive<br/>transfusion in parallel"]
```

Point at a box to see its supporting recommendation.

This covers patients with vital signs and no impending arrest. JTS describes ongoing output above 200–250 mL per hour as one sign of significant bleeding. Treatment of shock proceeds in parallel.
