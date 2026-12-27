---
title: 'Vertigo and dizziness'
license: cc-by-4.0
diagram:
  summary: 'Sorting stroke from ear causes by timing and triggers.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Vertigo' }]
  specialties: [Neurology, Emergency medicine, General practice]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [vertigo-2025/hist, vertigo-2025/ear]
    red: [vertigo-2025/red]
    su: [vertigo-2025/stroke]
    pat: [vertigo-2025/hist]
    hints: [vertigo-2025/hints, vertigo-2025/gait]
    per: [vertigo-2025/hints]
    pos: [vertigo-2025/bppv]
    bp: [vertigo-2025/bppv, vertigo-2025/refr]
    spon: [vertigo-2025/hist]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Vertigo and dizziness' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: cochlea, label: Cochlea (inner ear), latin: 'cochlea', select: ['ZA:collection:Cochlea'] }
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:bp', to: cochlea, type: shown-on-body }
  - { from: 'box:per', to: cochlea, type: shown-on-body }
  - { from: 'box:su', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Vertigo: timing, triggers,<br/>look in the ears"] --> red{"Red flags?"}
  red -->|yes| su["Emergency department or<br/>stroke unit, brain imaging"]
  red -->|no| pat{"Pattern?"}
  pat -->|continuous, acute| hints{"HINTS central, new hearing loss<br/>or cannot stand?"}
  hints -->|yes| su
  hints -->|no| per["Likely acute unilateral<br/>vestibulopathy"]
  pat -->|set off by position| pos{"Typical positional<br/>nystagmus?"}
  pos -->|yes| bp["Benign positional vertigo:<br/>repositioning manoeuvre"]
  pos -->|no| spon["Further neurological and<br/>ear assessment"]
  pat -->|spontaneous episodes| spon
```

Point at a box to see the recommendation behind it.

Red flags include double vision, trouble swallowing or speaking, numbness, clumsiness, new headache or neck pain, fever and loss of consciousness. Positional nystagmus that stays after repeated manoeuvres also needs a search for a central cause.
