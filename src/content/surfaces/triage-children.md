---
title: 'Sick child: who goes first'
license: za-ndoh
diagram:
  summary: 'Emergency signs and priority signs.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Emergency triage' }]
  specialties: [Paediatrics, Emergency medicine]
  systems: [Whole body]
  stages: [Diagnosis]
  patients: [Children]
  boxes:
    start: [za-kid-em/t1]
    em: [za-kid-em/t1]
    now: [za-kid-em/t1]
    pr: [za-kid-em/t2]
    soon: [za-kid-em/t2]
    q: [za-kid-em/t2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sick child: who goes first' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Child arrives"] --> em{"Not breathing well, blue, cold hands with<br/>weak pulse, coma, fits, very dry?"}
  em -->|yes| now["Treat at once,<br/>call for help"]
  em -->|no| pr{"Under 3 months, fever or low<br/>temperature, major burn?"}
  pr -->|yes| soon["Before the<br/>queue"]
  pr -->|no| q["Can wait; look<br/>again"]
```

Point at a box to see the recommendation behind it.

See also [fever in children](../fever-children/) and [shock in children](../shock-children/).
