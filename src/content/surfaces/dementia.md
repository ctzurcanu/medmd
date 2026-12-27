---
title: 'Losing memory: dementia?'
license: za-ndoh
diagram:
  summary: 'Causes that can be treated, then support.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Dementia' }]
  specialties: [Neurology, General practice, Geriatrics]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Older people]
  boxes:
    start: [za-phc-cns/d1]
    sud: [za-phc-cns/d1]
    del: [za-phc-cns/d1]
    rev: [za-phc-cns/d1]
    tre: [za-phc-cns/d1]
    sp: [za-phc-cns/d3]
    ref: [za-phc-cns/d3]
    sup: [za-phc-cns/d2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Losing memory: dementia?' }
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
  start["Memory or thinking getting<br/>worse over months"] --> sud{"Started within<br/>days?"}
  sud -->|yes| del["Delirium: look for<br/>infection, medicines"]
  sud -->|no| rev{"Thyroid, vitamin B12, medicines,<br/>low mood, dehydration?"}
  rev -->|found| tre["Treat it, then<br/>look again"]
  rev -->|none| sp{"Under 60, no cause found,<br/>or dangerous behaviour?"}
  sp -->|yes| ref["Refer"]
  sp -->|no| sup["Support: daily rhythm, safety,<br/>driving, family"]
```

Point at a box to see the recommendation behind it.

Delirium starts quickly and goes up and down; dementia is slow (general knowledge).
