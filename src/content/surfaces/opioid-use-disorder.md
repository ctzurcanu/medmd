---
title: 'Opioid use disorder'
license: us-public-domain
diagram:
  summary: 'Lasting medicine, not withdrawal alone.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Opioid use disorder' }]
  specialties: [Addiction medicine, Psychiatry, General practice]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [va-sud-2021/wd]
    can: [va-sud-2021/o1]
    one: [va-sud-2021/o1]
    no: [va-sud-2021/o2, va-sud-2021/cl]
    det: [va-sud-2021/cl]
    nal: [va-sud-2021/o2]
    keep: [va-sud-2021/o1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Opioid use disorder' }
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
  start["Opioid use disorder:<br/>no withdrawal treatment<br/>without a lasting plan"] --> can{"Buprenorphine or methadone<br/>possible?"}
  can -->|yes| one["Buprenorphine/naloxone, or methadone<br/>in a licensed programme"]
  can -->|no| no{"Free of<br/>opioids?"}
  no -->|no| det["Clonidine or lofexidine<br/>for withdrawal"]
  no -->|yes| nal["Naltrexone injection<br/>once a month"]
  det --> nal
  one --> keep["Continue"]
```

Point at a box to see the recommendation behind it.

Tolerance falls after stopping, so a return to the old dose can kill. That sentence is general knowledge, not taken from this guideline.
