---
title: 'Aphasia: losing words after a stroke'
license: cc-by-nc-4.0
diagram:
  summary: 'How much speech therapy, and how.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Aphasia' }, { name: 'Stroke' }]
  specialties: [Neurology, Rehabilitation]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    all: none
    plan: [eso-aphasia-2025/dose, eso-aphasia-2025/int]
    way: [eso-aphasia-2025/way]
    p: [eso-aphasia-2025/way]
    d: [eso-aphasia-2025/way]
    fit: [eso-aphasia-2025/fit, eso-aphasia-2025/tdcs]
    more: none
    again: [eso-aphasia-2025/dose]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Aphasia: losing words after a stroke' }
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
  start["Trouble speaking, understanding,<br/>reading or writing"] --> all["Speak slowly, one thing at a time;<br/>use pictures; the mind is there"]
  all --> plan["Speech therapy: 20 hours or more,<br/>3 hours a week on 4 days"]
  plan --> way{"What<br/>suits?"}
  way -->|near a therapist| p["In person, alone<br/>or in a group"]
  way -->|far or tired| d["Digital, with<br/>a therapist"]
  p --> fit["Words from the<br/>person's own life"]
  d --> fit
  fit --> more{"Goals<br/>reached?"}
  more -->|not yet| again["Another block,<br/>also years later"]
```

Point at a box to see the recommendation behind it.

How to speak with the person and treatment after years are general knowledge. Aphasia that begins suddenly is an emergency.
