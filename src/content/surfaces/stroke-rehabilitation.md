---
title: 'Rehabilitation after a stroke'
license: us-public-domain
diagram:
  summary: 'What helps for each problem.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Stroke' }]
  specialties: [Neurology, Rehabilitation medicine]
  systems: [Nervous system, Musculoskeletal system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: none
    p: [va-stroke-rehab-2024/task]
    mov: [va-stroke-rehab-2024/task, va-stroke-rehab-2024/mir, va-stroke-rehab-2024/rhy, va-stroke-rehab-2024/nmes]
    stiff: [va-stroke-rehab-2024/bot]
    sw: [va-stroke-rehab-2024/sw]
    mood: [va-stroke-rehab-2024/dep, va-stroke-rehab-2024/nod]
    neg: [va-stroke-rehab-2024/mir]
    home: [va-stroke-rehab-2024/case, va-stroke-rehab-2024/tel]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Rehabilitation after a stroke' }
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
  start["Stable after<br/>a stroke"] --> p{"Which problems?"}
  p -->|movement, walking| mov["Repeated practice of real tasks;<br/>mirror therapy, stimulation"]
  p -->|stiffness in one area| stiff["Botulinum toxin"]
  p -->|swallowing| sw["Chin tuck and breathing<br/>muscle exercises"]
  p -->|neglect of one side| neg["Mirror therapy"]
  p -->|low mood| mood["Antidepressant or<br/>talking treatment"]
  mov --> home["Going home: case manager,<br/>therapy also at a distance"]
  stiff --> home
  sw --> home
  neg --> home
  mood --> home
```

Point at a box to see the recommendation behind it.

Antidepressants are not given just to prevent depression. For many other methods, such as robots or virtual reality, the evidence was not enough.
