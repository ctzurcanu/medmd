---
title: "Suspected cardiac tamponade after chest trauma"
license: us-government-work
diagram:
  summary: "Interpret pericardial ultrasound when a patient with a penetrating chest injury is hypotensive."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Cardiac tamponade" }, { name: "Chest trauma" }]
  specialties: [Emergency medicine, Cardiothoracic surgery]
  systems: [Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [jts-chest-trauma-2018/p6-heart]
    scan: [jts-chest-trauma-2018/p6-heart]
    surgery: [jts-chest-trauma-2018/p9-tamponade]
    risk: [jts-chest-trauma-2018/p6-negative]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Suspected cardiac tamponade after chest trauma" }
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
  start["Hypotension after penetrating<br/>chest trauma"] --> scan{"Blood visible in the<br/>pericardium on ultrasound?"}
  scan -->|yes| surgery["Immediate surgical treatment<br/>without further diagnostic delay"]
  scan -->|no| risk["Cardiac injury remains possible<br/>Blood may drain into the chest"]
```

Point at a box to see its supporting recommendation.

Do not rely on distended neck veins or muffled heart sounds to identify traumatic tamponade.
