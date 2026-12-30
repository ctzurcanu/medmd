---
title: "Protecting blood flow during fracture stabilisation"
license: us-government-work
diagram:
  summary: "Coordinate fracture and vascular care when a limb needs arterial repair or temporary shunting."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Limb fracture" }, { name: "Arterial injury" }]
  specialties: [Vascular surgery, Orthopaedics]
  systems: [Musculoskeletal system, Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [jts-limb-fractures-2026/p8-vascular]
    agree: [jts-limb-fractures-2026/p8-vascular]
    flow: [jts-limb-fractures-2026/p9-flow]
    problem: [jts-limb-fractures-2026/p9-repair]
    check: [jts-limb-fractures-2026/p9-repair]
    monitor: [jts-limb-fractures-2026/p9-watch]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Protecting blood flow during fracture stabilisation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Fracture with an artery needing<br/>repair or temporary shunting"] --> agree["Plan both procedures together<br/>Prioritise limb perfusion"]
  agree --> flow["Check distal pulses or Doppler<br/>frequently during fixation"]
  flow --> problem{"Concern about<br/>distal flow?"}
  problem -->|yes| check["Immediate vascular reassessment<br/>of the shunt or repair"]
  problem -->|no| monitor["Continue monitoring<br/>throughout fixation"]
```

Point at a box to see its supporting recommendation.

The orthopaedic and vascular teams plan the order together. Time without adequate blood supply, limb deformity and positioning can all influence the sequence.
