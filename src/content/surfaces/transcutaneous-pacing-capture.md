---
title: "Checking capture during transcutaneous pacing"
license: us-government-work
diagram:
  summary: "Verify ECG and pulse findings, then assess reversible causes of failed external pacing."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Bradycardia" }, { name: "Atrioventricular block" }]
  specialties: [Cardiology, Intensive care]
  systems: [Cardiovascular system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [jts-temporary-pacing-2025/p4-capture]
    electrical: [jts-temporary-pacing-2025/p4-capture]
    mechanical: [jts-temporary-pacing-2025/p4-capture]
    recheck: [jts-temporary-pacing-2025/p4-reassess]
    loss: [jts-temporary-pacing-2025/p4-failure]
    pads: [jts-temporary-pacing-2025/p5-reversible]
    metabolic: [jts-temporary-pacing-2025/p5-reversible]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Checking capture during transcutaneous pacing" }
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
  start["Adult receiving external pacing<br/>during critical care transport"] --> electrical{"Electrical capture<br/>on the ECG?"}
  electrical -->|yes| mechanical{"Matching pulse<br/>palpable?"}
  mechanical -->|yes| recheck["Reassess circulation and comfort"]
  electrical -->|no| loss["Treat loss of capture urgently<br/>Consider cardiology support"]
  mechanical -->|no| loss
  loss --> pads["Check pad contact and position"]
  pads --> metabolic["Correct hypoxaemia or acidaemia"]
```

Point at a box to see its supporting recommendation.

The Critical Care Air Transport Team (CCATT) distinguishes electrical capture on the ECG from mechanical capture on pulse examination. This chart covers verification and possible contributors to failure, with device adjustments left to trained staff.
