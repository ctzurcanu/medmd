---
title: 'Keratoconus in children'
license: cc-by-nc-4.0
diagram:
  summary: 'A cornea that bulges: act early.'
  topic: "Eyes, ears, nose and teeth"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Keratoconus' }]
  specialties: [Ophthalmology, Paediatrics]
  systems: [Sense organs]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: none
    map: [ern-keratoconus-2025/tomo]
    rub: [ern-keratoconus-2025/rub]
    worse: [ern-keratoconus-2025/fu]
    cxl: [ern-keratoconus-2025/cxl]
    wait: [ern-keratoconus-2025/fu]
    see: none
    after: [ern-keratoconus-2025/fu, ern-keratoconus-2025/fell]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Keratoconus in children' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Blurred sight that glasses do not<br/>fully correct, much rubbing"] --> map["Map of both<br/>corneas"]
  map --> rub["Do not rub;<br/>treat allergy"]
  rub --> worse{"Worse on<br/>the map?"}
  worse -->|not yet| wait["Again in 3 months, from<br/>age 12 in 4 months"]
  wait --> worse
  worse -->|yes| cxl["Crosslinking<br/>soon"]
  cxl --> see["Glasses or hard<br/>contact lenses"]
  see --> after["Go on checking,<br/>also the other eye"]
```

Point at a box to see the recommendation behind it.

The first signs and contact lenses are general knowledge.
