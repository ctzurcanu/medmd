---
title: 'Post-traumatic stress disorder'
license: us-public-domain
diagram:
  summary: 'Talking treatment first, medicines second.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Post-traumatic stress disorder' }, { name: 'Acute stress disorder' }]
  specialties: [Psychiatry, General practice]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [va-ptsd-2023/scr]
    long: [va-ptsd-2023/dx, va-ptsd-2023/asd]
    asd: [va-ptsd-2023/asd]
    want: [va-ptsd-2023/psy]
    psy: [va-ptsd-2023/whi, va-ptsd-2023/vid]
    med: [va-ptsd-2023/med, va-ptsd-2023/ben, va-ptsd-2023/can]
    fu: [va-ptsd-2023/fu]
    sw: [va-ptsd-2023/psy, va-ptsd-2023/med]
    go: [va-ptsd-2023/fu]
    nig: [va-ptsd-2023/nig]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Post-traumatic stress disorder' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Symptoms after trauma:<br/>screening questions"] --> long{"Longer than<br/>1 month?"}
  long -->|no| asd["Acute stress disorder: trauma-focused<br/>cognitive therapy"]
  long -->|yes, confirmed<br/>by interview| want{"Trauma therapy wanted<br/>and available?"}
  want -->|yes| psy["Cognitive processing, EMDR or<br/>prolonged exposure"]
  want -->|no| med["Sertraline, paroxetine<br/>or venlafaxine"]
  psy --> fu{"Better after<br/>8–12 weeks?"}
  med --> fu
  fu -->|yes| go["Finish; plan<br/>for relapse"]
  fu -->|no| sw["Try another of<br/>these treatments"]
  psy -.-> nig["Nightmares:<br/>consider prazosin"]
  med -.-> nig
```

Point at a box to see the recommendation behind it.

Benzodiazepines and cannabis are advised against. Therapy by video works too.
