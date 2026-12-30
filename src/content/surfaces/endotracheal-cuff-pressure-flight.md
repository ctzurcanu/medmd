---
title: "Endotracheal cuff pressure during air transport"
license: us-government-work
diagram:
  summary: "Use a manometer to identify pressure changes during ascent and descent."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Respiratory failure" }]
  specialties: [Intensive care, Anaesthesia]
  systems: [Respiratory system]
  stages: [Prevention, Follow-up]
  patients: [Adults]
  boxes:
    start: [jts-transport-ventilation-2025/p5-manometer]
    repeat: [jts-transport-ventilation-2025/p11-recheck]
    pressure: [jts-transport-ventilation-2025/p5-target]
    low: [jts-transport-ventilation-2025/p5-risk]
    high: [jts-transport-ventilation-2025/p5-risk]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Endotracheal cuff pressure during air transport" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: trachea, label: Windpipe, select: ['LOCAL:male:trachea'], view: front }
links:
  - { from: 'box:start', to: trachea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Intubated adult<br/>Measure cuff pressure before flight"] --> repeat["Repeat and document at cruise,<br/>during descent and after landing"]
  repeat --> pressure{"Relative to the usual<br/>20–30 cmH₂O target?"}
  pressure -->|below| low["Risk of aspiration<br/>or lung volume loss"]
  pressure -->|above| high["Risk of tracheal<br/>mucosal damage"]
  pressure -->|within target| repeat
```

Point at a box to see its supporting recommendation.

The Critical Care Air Transport Team (CCATT) advises use of a manometer. Cuff pressure tends to rise during ascent and fall during descent.
