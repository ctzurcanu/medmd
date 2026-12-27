---
title: 'Tension-type headache'
license: cc-by-4.0
diagram:
  summary: 'Painkillers for occasional headache, amitriptyline for frequent headache.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Tension-type headache' }]
  specialties: [General practice, Neurology]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    days: [ehf-headache-2019/tacute, ehf-headache-2019/tpro]
    pain: [ehf-headache-2019/tacute, ehf-headache-2019/tavoid]
    pro: [ehf-headache-2019/tpro, ehf-headache-2019/tami]
    wait: [ehf-headache-2019/tstop]
    good: [ehf-headache-2019/tstop]
    stop: [ehf-headache-2019/tstop]
    other: [ehf-headache-2019/tami]
    ref: [ehf-headache-2019/tref]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Tension-type headache' }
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
  start["Tension-type headache"] --> days{"More than 2 days<br/>a week?"}
  days -->|no| pain["Ibuprofen or aspirin;<br/>no opioids, no triptans"]
  days -->|yes| pro["Amitriptyline at night from<br/>10 mg, instead of painkillers"]
  pro --> wait["Judge after<br/>2 to 3 months"]
  wait --> good{"Good control?"}
  good -->|yes| stop["Consider tapering<br/>after 6 months"]
  good -->|no| other["Mirtazapine, then<br/>venlafaxine"]
  other --> ref["Still no response:<br/>pain management programme"]
```

Point at a box to see the recommendation behind it.

Children take ibuprofen only, 200–400 mg by age and weight. Aspirin is for adults.
