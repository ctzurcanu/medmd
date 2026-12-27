---
title: 'Cardiac arrest during surgery'
license: cc-by-4.0
diagram:
  summary: 'Compressions, rhythm and the cause.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cardiac arrest' }]
  specialties: [Anaesthesia, Surgery, Intensive care]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [esaic-arrest-2023/ccc, esaic-arrest-2023/mon]
    rh: none
    vf: [esaic-arrest-2023/vf]
    asy: [esaic-arrest-2023/asy]
    cause: [esaic-arrest-2023/mon]
    hae: [esaic-arrest-2023/hae]
    pe: [esaic-arrest-2023/pe]
    rosc: none
    post: none
    open: [esaic-arrest-2023/open]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cardiac arrest during surgery' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Compressions; watch carbon dioxide<br/>and arterial pressure"] --> rh{"Rhythm?"}
  rh -->|fibrillation or tachycardia| vf["Defibrillate at once"]
  rh -->|P waves only| asy["Emergency pacing"]
  rh -->|other| cause{"Find the cause;<br/>echo helps"}
  cause -->|bleeding| hae["Stop the bleeding,<br/>massive transfusion"]
  cause -->|lung embolism| pe["VA-ECMO or<br/>thrombolysis"]
  vf --> rosc{"Circulation<br/>back?"}
  asy --> rosc
  hae --> rosc
  pe --> rosc
  rosc -->|yes| post["Intensive care"]
  rosc -->|no| open["VA-ECMO, or consider open<br/>chest massage"]
```

Point at a box to see the recommendation behind it.

The cause in the operating room is often the illness, the operation or the anaesthetic, so the search for it starts at once.
