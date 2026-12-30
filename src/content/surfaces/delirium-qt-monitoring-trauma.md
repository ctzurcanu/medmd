---
title: "QT monitoring during delirium treatment after trauma"
license: us-government-work
diagram:
  summary: "Compare the daily corrected QT interval with its baseline during haloperidol or quetiapine treatment."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Delirium" }, { name: "Prolonged QT interval" }]
  specialties: [Intensive care, Cardiology]
  systems: [Cardiovascular system, Nervous system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [jts-pain-2021/p10-ecg]
    ecg: [jts-pain-2021/p10-ecg]
    high: [jts-pain-2021/p10-stop]
    change: [jts-pain-2021/p10-stop]
    stopdrug: [jts-pain-2021/p10-stop]
    monitor: [jts-pain-2021/p10-ecg]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "QT monitoring during delirium treatment after trauma" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, select: ['TA98HEART:male:whole'], view: front }
links:
  - { from: 'box:ecg', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Haloperidol or quetiapine for delirium<br/>after trauma, baseline QTc known"] --> ecg["Check QTc daily on an ECG"]
  ecg --> high{"QTc above 500 ms?"}
  high -->|yes| stopdrug["Stop the drug"]
  high -->|no| change{"Rise of at least 60 ms<br/>from baseline?"}
  change -->|yes| stopdrug
  change -->|no| monitor["Keep checking QTc daily<br/>while the drug is in use"]
```

Point at a box to see its supporting recommendation.

QTc is the QT interval corrected for heart rate. Either threshold meets the Joint Trauma System stopping rule. A value above 500 ms is enough to meet it even if baseline QTc is unknown.
