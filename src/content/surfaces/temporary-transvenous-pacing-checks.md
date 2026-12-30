---
title: "Checks after temporary transvenous pacemaker placement"
license: us-government-work
diagram:
  summary: "Check lead position, assess the lungs and ensure external pacing backup before transport."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Bradycardia" }, { name: "Atrioventricular block" }]
  specialties: [Cardiology, Intensive care]
  systems: [Cardiovascular system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [jts-temporary-pacing-2025/p8-backup]
    pads: [jts-temporary-pacing-2025/p8-backup]
    xray: [jts-temporary-pacing-2025/p8-imaging]
    film: [jts-temporary-pacing-2025/p8-imaging]
    ultrasound: [jts-temporary-pacing-2025/p8-imaging]
    capture: [jts-temporary-pacing-2025/p8-ecg]
    record: [jts-temporary-pacing-2025/p8-depth]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Checks after temporary transvenous pacemaker placement" }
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
  start["Temporary transvenous pacemaker<br/>in place before critical care transport"] --> pads["Apply external pads and<br/>have backup pacing available"]
  pads --> xray{"Chest X-ray available?"}
  xray -->|yes| film["Confirm wire position and<br/>check for pneumothorax"]
  xray -->|no| ultrasound["Consider bedside ultrasound<br/>for lung sliding and wire position"]
  film --> capture["Confirm capture with a<br/>12-lead ECG if available"]
  ultrasound --> capture
  capture --> record["Document pacing wire depth"]
```

Point at a box to see its supporting recommendation.

The Critical Care Air Transport Team (CCATT) recommends these checks before transfer. Recording wire depth provides a reference if displacement is suspected later.
