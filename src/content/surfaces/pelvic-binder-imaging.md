---
title: "Pelvic X-rays with a binder in place"
license: us-government-work
diagram:
  summary: "Decide when the trauma team can release the binder to check for a hidden pelvic ring injury."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Pelvic fracture" }]
  specialties: [Emergency medicine, Orthopaedics, Radiology]
  systems: [Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [jts-pelvis-2026/p5-xray]
    stable: [jts-pelvis-2026/p5-release]
    hold: [jts-pelvis-2026/p5-release]
    repeat: [jts-pelvis-2026/p5-release]
    ring: [jts-pelvis-2026/p7-ring]
    reduce: [jts-pelvis-2026/p7-ring]
    confirm: [jts-pelvis-2026/p7-ring]
    other: [jts-pelvis-2026/p5-other]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Pelvic X-rays with a binder in place" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: hip, label: Hip bone, select: ['TA98BODY:A02.5.01.001'], view: front }
links:
  - { from: 'box:start', to: hip, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Take a pelvic X-ray with<br/>the binder secured"] --> stable{"Haemodynamically stable?"}
  stable -->|no| hold["Keep the binder secured<br/>during resuscitation"]
  stable -->|yes| repeat["Alert the team, release the binder<br/>and repeat the film under monitoring"]
  repeat --> ring{"Displacement or<br/>rotational instability?"}
  ring -->|yes| reduce["Reduce the pelvis and<br/>secure the binder again at once"]
  reduce --> confirm["Confirm reduction on X-ray"]
  ring -->|no| other["Continue checking for<br/>associated injuries"]
```

Point at a box to see its supporting recommendation.

An initial film taken with the binder tightened can conceal pelvic ring instability. This is a monitored trauma team assessment.
