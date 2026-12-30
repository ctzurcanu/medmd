---
title: "Splint selection for lower limb fractures"
license: us-government-work
diagram:
  summary: "Distinguish a femoral fracture from injuries of the shin, ankle or foot when selecting temporary support."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Lower limb fracture" }]
  specialties: [Emergency medicine, Orthopaedics]
  systems: [Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [jts-limb-fractures-2026/p8-leg]
    site: [jts-limb-fractures-2026/p8-leg]
    foot: [jts-limb-fractures-2026/p8-leg]
    leg: [jts-limb-fractures-2026/p8-leg]
    thigh: [jts-limb-fractures-2026/p5-femur]
    xray: [jts-limb-fractures-2026/p9-unseen]
    transfer: [jts-limb-fractures-2026/p9-unseen]
    access: [jts-limb-fractures-2026/p8-access]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Splint selection for lower limb fractures" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: tibia, label: Shin bone, select: ['TA98BODY:A02.5.06.001'], view: front }
links:
  - { from: 'box:leg', to: tibia, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Temporary support for a<br/>lower limb fracture"] --> xray{"Closed pattern unclear<br/>and no X-ray?"}
  xray -->|yes| transfer["Splint without traction<br/>and transfer for imaging"]
  xray -->|no| site{"Fracture site?"}
  site -->|femur| thigh["Traction or another<br/>suitable splint"]
  site -->|tibia| leg["Long leg splint"]
  site -->|ankle or foot| foot["Below-knee splint"]
  thigh --> access["Keep access for compartment checks<br/>and reassess circulation and nerves"]
  foot --> access
  leg --> access
  transfer --> access
```

Point at a box to see its supporting recommendation.

These are temporary options for the trauma team. Check the limb before and after all splinting, including when transfer for imaging is needed.
