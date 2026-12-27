---
title: 'Parkinson’s disease: medicines for movement'
license: cc-by-4.0
diagram:
  summary: 'Starting, fluctuations and dyskinesia.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Parkinson’s disease' }]
  specialties: [Neurology]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [dgn-parkinson-2024/mono, dgn-parkinson-2024/ach]
    levo: [dgn-parkinson-2024/levo]
    alt: [dgn-parkinson-2024/mono, dgn-parkinson-2024/sw]
    prob: none
    add: [dgn-parkinson-2024/add]
    dys: [dgn-parkinson-2024/ama]
    go: [dgn-parkinson-2024/levo]
    sev: [dgn-parkinson-2024/apo]
    apo: [dgn-parkinson-2024/apo]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Parkinson’s disease: medicines for movement' }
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
  start{"Strong effect needed, older<br/>or other illnesses?"} -->|yes| levo["Levodopa, lowest<br/>effective dose"]
  start -->|no| alt["Dopamine agonist, MAO-B<br/>inhibitor or levodopa"]
  levo --> prob{"Later on<br/>levodopa?"}
  alt --> prob
  prob -->|works steadily| go["Continue"]
  prob -->|wears off| add["Add an MAO-B or<br/>COMT inhibitor"]
  prob -->|extra movements| dys["Amantadine, with<br/>monitoring"]
  add --> sev{"Still severe<br/>off periods?"}
  sev -->|yes| apo["Apomorphine or inhaled levodopa;<br/>specialist centre"]
  sev -->|no| go
```

Point at a box to see the recommendation behind it.

The first choice weighs effect, side effects, age, other illnesses and the person's life. Anticholinergics are used only in exceptional cases.
