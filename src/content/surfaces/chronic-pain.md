---
title: 'Long-lasting pain that is not from cancer'
license: za-ndoh
diagram:
  summary: 'Goals first, few opioids.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chronic pain' }]
  specialties: [General practice, Anaesthesia]
  systems: [Musculoskeletal system, Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-pain/a]
    act: [za-pain/a]
    simp: [za-pain/b]
    bet: [za-pain/c]
    go: [za-pain/a]
    tra: [za-pain/c, za-pain/d, za-pain/f]
    two: [za-pain/c]
    cont: [za-pain/c]
    stop: [za-pain/c]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Long-lasting pain that is not from cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Pain for months: cause, mood,<br/>goals, substance use"] --> act["Movement, physiotherapy,<br/>social support"]
  act --> simp["Paracetamol; ibuprofen<br/>for a short time"]
  simp --> bet{"Good enough?"}
  bet -->|yes| go["Go on, follow<br/>the goals"]
  bet -->|no| tra["Tramadol with paracetamol;<br/>laxative"]
  tra --> two{"Less pain after<br/>2 weeks?"}
  two -->|yes| cont["Check every<br/>4 weeks"]
  two -->|no| stop["Reduce and stop;<br/>think again"]
```

Point at a box to see the recommendation behind it.

Do not combine tramadol with benzodiazepines or other opioids. See [opioids for pain](../opioids-for-pain/) and [low back pain](../chronic-low-back-pain/).
