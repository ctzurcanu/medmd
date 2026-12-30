---
title: "Sleep during weight management"
license: cc-by-4.0
diagram:
  summary: "Discuss age-related sleep needs and identify sleep symptoms that may warrant an overnight study."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Obesity" }, { name: "Overweight" }, { name: "Sleep disturbance" }]
  specialties: [General practice, Sleep medicine]
  systems: [Nervous system, Respiratory system]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    start: [nz-adult-weight-2017/p08sleep]
    age: [nz-adult-weight-2017/p23duration]
    adult: [nz-adult-weight-2017/p23duration]
    older: [nz-adult-weight-2017/p23duration]
    routine: [nz-adult-weight-2017/p23routine]
    trouble: [nz-adult-weight-2017/p23routine]
    naps: [nz-adult-weight-2017/p23routine]
    suspect: [nz-adult-weight-2017/p08sleep, nz-adult-weight-2017/p23study]
    study: [nz-adult-weight-2017/p23study]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Sleep during weight management" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Ask about sleep duration,<br/>snoring, pauses and daytime sleepiness"] --> age{"Age?"}
  age -->|18–65| adult["Discuss 7–9 hours of sleep"]
  age -->|over 65| older["Discuss 7–8 hours of sleep"]
  adult --> routine["Encourage a regular sleep schedule"]
  older --> routine
  routine --> trouble{"Trouble sleeping at night?"}
  trouble -->|yes| naps["Suggest avoiding daytime naps"]
  start --> suspect{"Sleep apnoea suspected?"}
  suspect -->|yes| study["Consider an overnight<br/>sleep study"]
```

Point at a box to see its supporting recommendation.

New Zealand’s guide describes typical sleep needs. It found insufficient evidence that sleep advice itself leads to weight loss.
