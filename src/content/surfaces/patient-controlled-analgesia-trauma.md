---
title: "Patient-controlled opioid analgesia after trauma"
license: us-government-work
diagram:
  summary: "Check pain control, nursing supervision and access to naloxone before starting the pump."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Acute pain" }, { name: "Trauma" }]
  specialties: [Anaesthesia, Surgery]
  systems: [Nervous system, Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [jts-pain-2021/p8-pump]
    pain: [jts-pain-2021/p8-pump]
    first: [jts-pain-2021/p8-pump]
    ready: [jts-pain-2021/p8-monitor]
    hold: [jts-pain-2021/p8-monitor]
    pump: [jts-pain-2021/p8-pump, jts-pain-2021/p8-monitor]
    rescue: [jts-pain-2021/p8-monitor]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Patient-controlled opioid analgesia after trauma" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:rescue', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Trauma team plans patient-controlled<br/>opioid analgesia"] --> pain{"Pain already<br/>controlled?"}
  pain -->|no| first["Establish pain relief<br/>before starting the pump"]
  pain -->|yes| ready{"Nursing observation and<br/>naloxone available?"}
  first --> ready
  ready -->|no| hold["Arrange both before<br/>starting the pump"]
  ready -->|yes| pump["The patient requests doses<br/>under nursing observation"]
  pump --> rescue["Keep naloxone available for<br/>opioid-related breathing problems"]
```

Point at a box to see its supporting recommendation.

These checks apply after the team has selected an adult for patient-controlled analgesia. The diagram does not cover patient selection or pump settings.
