---
title: 'Obsessive-compulsive disorder'
license: za-ndoh
diagram:
  summary: 'Therapy and an SSRI, for long enough.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Obsessive-compulsive disorder' }]
  specialties: [Psychiatry, General practice]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    flu: [za-mental/o1, za-mental/o2]
    b: [za-mental/o1]
    up: [za-mental/o1]
    ref: none
    keep: [za-mental/o3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Obsessive-compulsive disorder' }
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
  start["Obsessions or compulsions that<br/>disturb life: offer therapy"] --> flu["Fluoxetine, or<br/>citalopram"]
  flu --> b{"Good answer?"}
  b -->|partly| up["Raise to 40 mg"]
  b -->|no| ref["Specialist"]
  b -->|yes| keep["At least 12 months"]
  up --> keep
```

Point at a box to see the recommendation behind it.

Therapy means cognitive behavioural therapy with exposure; that step is general knowledge, not taken from the part that was read.
