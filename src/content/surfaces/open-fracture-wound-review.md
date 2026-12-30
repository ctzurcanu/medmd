---
title: "Protecting exposed structures in an open limb wound"
license: us-government-work
diagram:
  summary: "Choose wound protection and plan reassessment after initial surgical debridement."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Open fracture" }, { name: "Traumatic wound" }]
  specialties: [Orthopaedics, Surgery]
  systems: [Musculoskeletal system, Skin]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [jts-limb-fractures-2026/p5-preserve]
    exposed: [jts-limb-fractures-2026/p7-exposed]
    protect: [jts-limb-fractures-2026/p7-exposed]
    review: [jts-limb-fractures-2026/p7-review]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Protecting exposed structures in an open limb wound" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Complex limb wound after debridement<br/>Preserve viable tissue"] --> exposed{"Exposed vessel<br/>or nerve?"}
  exposed -->|yes| protect["Avoid vacuum therapy nearby<br/>Use a non-adherent layer<br/>and soft dry dressings"]
  exposed -->|no| review["Plan repeat assessment and<br/>debridement every 24–48 hours"]
  protect --> review
```

Point at a box to see its supporting recommendation.

This applies to complex traumatic wounds where serial surgical reassessment is available. Absence of exposed vessels or nerves alone does not establish suitability for vacuum therapy.
