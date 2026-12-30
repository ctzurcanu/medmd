---
title: "Suspected contained great vessel injury after blunt trauma"
license: us-government-work
diagram:
  summary: "Recognise mediastinal clues and look for other bleeding when blood pressure falls."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Chest trauma" }, { name: "Great vessel injury" }]
  specialties: [Emergency medicine, Radiology, Vascular surgery]
  systems: [Cardiovascular system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [jts-chest-trauma-2018/p6-mediastinum]
    low: [jts-chest-trauma-2018/p7-hypotension]
    bleed: [jts-chest-trauma-2018/p7-hypotension]
    cta: [jts-chest-trauma-2018/p6-angiography]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Suspected contained great vessel injury after blunt trauma" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: aorta, label: Aortic arch, select: ['BDM:male:human_20_male_cardiovascular_system-aortic_arch_ID'], view: front }
links:
  - { from: 'box:start', to: aorta, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Possible contained great vessel injury<br/>after major blunt chest trauma"] --> low{"Hypotensive?"}
  low -->|yes| bleed["Search for other sources<br/>of bleeding and shock"]
  low -->|no, suitable for CT| cta["CT angiography to establish<br/>the vascular diagnosis"]
```

Point at a box to see its supporting recommendation.

A widened mediastinum on chest X-ray is a clue. This pathway addresses suspected contained injury and does not establish when an unstable patient can undergo CT.
