---
title: "Splint selection for upper limb injuries"
license: us-government-work
diagram:
  summary: "Choose a temporary splint or sling based on the site of injury."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Upper limb injury" }]
  specialties: [Emergency medicine, Orthopaedics]
  systems: [Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [jts-limb-fractures-2026/p8-hand]
    site: [jts-limb-fractures-2026/p8-hand]
    hand: [jts-limb-fractures-2026/p8-hand]
    forearm: [jts-limb-fractures-2026/p8-forearm]
    upper: [jts-limb-fractures-2026/p8-arm]
    pad: [jts-limb-fractures-2026/p8-limb]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Splint selection for upper limb injuries" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Upper limb injury needing<br/>temporary immobilisation"] --> site{"Injury site?"}
  site -->|finger or hand| hand["Volar resting splint"]
  site -->|forearm or elbow| forearm["Posterior long arm<br/>or sugar-tong splint"]
  site -->|shoulder or humerus fracture| upper["Sling and swathe or coaptation<br/>splint with armpit padding"]
  hand --> pad["Repeat and record the<br/>neurovascular examination"]
  forearm --> pad
  upper --> pad
```

Point at a box to see its supporting recommendation.

See [initial fracture care](../limb-fracture-initial-care/) for assessment before splinting and checks for compartment syndrome.
