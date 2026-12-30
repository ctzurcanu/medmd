---
title: "Initial assessment of a limb fracture"
license: us-government-work
diagram:
  summary: "Check blood supply, nerve function and open wounds before and after temporary splinting."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Limb fracture" }]
  specialties: [Emergency medicine, Orthopaedics]
  systems: [Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [jts-limb-fractures-2026/p5-priorities]
    exam: [jts-limb-fractures-2026/p8-checks]
    check: [jts-limb-fractures-2026/p8-checks]
    open: [jts-limb-fractures-2026/p5-open]
    wound: [jts-limb-fractures-2026/p5-open]
    splint: [jts-limb-fractures-2026/p8-splint]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Initial assessment of a limb fracture" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Suspected limb fracture after<br/>immediate life threats are addressed"] --> exam["Document circulation, nerve function<br/>and signs of compartment syndrome"]
  exam --> open{"Open fracture?"}
  open -->|yes| wound["Address the wound, start antibiotics<br/>and arrange early surgical care"]
  open -->|no| splint["Pad pressure points and splint<br/>across the joints above and below"]
  wound --> splint
  splint --> check["Repeat and record the limb examination"]
```

Point at a box to see its supporting recommendation.

This pathway covers temporary stabilisation. Open fractures also need assessment for [tetanus prevention](../tetanus-wounds/).
