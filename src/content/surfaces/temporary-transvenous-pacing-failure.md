---
title: "Suspected temporary transvenous pacemaker failure"
license: us-government-work
diagram:
  summary: "Prepare external pacing while distinguishing failure to pace, loss of capture and abnormal sensing."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Pacemaker malfunction" }]
  specialties: [Cardiology, Intensive care]
  systems: [Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [jts-temporary-pacing-2025/p7-urgent]
    ready: [jts-temporary-pacing-2025/p7-urgent]
    checks: [jts-temporary-pacing-2025/p7-connections]
    pattern: [jts-temporary-pacing-2025/p7-output, jts-temporary-pacing-2025/p7-mechanical, jts-temporary-pacing-2025/p8-sensing]
    output: [jts-temporary-pacing-2025/p7-output]
    capture: [jts-temporary-pacing-2025/p7-mechanical]
    sense: [jts-temporary-pacing-2025/p8-sensing]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Suspected temporary transvenous pacemaker failure" }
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
  start["Suspected temporary transvenous<br/>pacemaker failure during transport"] --> ready["Prepare external pacing immediately<br/>and seek specialist support"]
  ready --> checks["Check power, leads and wire position"]
  checks --> pattern{"What do the ECG<br/>and pulse show?"}
  pattern -->|spikes absent| output["Consider output failure<br/>or inhibition"]
  pattern -->|spikes without a pulse| capture["Possible loss of capture"]
  pattern -->|spikes at the wrong time| sense["Possible sensing failure"]
```

Point at a box to see its supporting recommendation.

This Critical Care Air Transport Team (CCATT) pathway helps identify the fault while emergency support proceeds. Device-specific settings are outside its scope.
