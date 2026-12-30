---
title: 'Screening for atrial fibrillation'
license: uspstf
diagram:
  summary: 'Distinguish checking the pulse in usual care from ECG or wearable screening in adults aged 50 or older.'
  topic: 'Heart and circulation'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Atrial fibrillation' }]
  specialties: [General practice, Cardiology]
  systems: [Cardiovascular system]
  stages: [Screening]
  patients: [Adults, Older adults]
  boxes:
    start: [uspstf-af-2022/scope]
    known: [uspstf-af-2022/scope]
    assess: [uspstf-af-2022/scope]
    method: [uspstf-af-2022/pulse]
    pulse: [uspstf-af-2022/pulse]
    device: [uspstf-af-2022/pulse]
    unknown: [uspstf-af-2022/uncertain]
    weigh: [uspstf-af-2022/harm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Screening for atrial fibrillation' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, select: ['TA98HEART:male:whole'], view: front }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
  - { from: 'box:device', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Age 50 or older"] --> known{"Known atrial fibrillation,<br/>suggestive symptoms or<br/>previous stroke or TIA?"}
  known -->|Yes| assess(["Use the relevant diagnostic<br/>or follow-up pathway"])
  known -->|No| method{"Method being considered?"}
  method -->|Feel the pulse| pulse(["Part of usual care"])
  method -->|ECG or device| device["Dedicated rhythm screening"]
  device --> unknown["Uncertain benefit versus harm<br/>for stroke prevention"]
  unknown --> weigh(["Consider misleading results<br/>and unnecessary treatment"])
```

TIA means transient ischaemic attack. The decision about [stroke prevention in established atrial fibrillation](../atrial-fibrillation-stroke-prevention/) requires a confirmed diagnosis.
