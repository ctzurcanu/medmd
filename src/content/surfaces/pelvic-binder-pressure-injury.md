---
title: "Preventing pressure injuries from a pelvic binder"
license: us-government-work
diagram:
  summary: "Protect the skin during temporary pelvic stabilisation and plan early fixation."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Pelvic fracture" }, { name: "Pressure injury" }]
  specialties: [Emergency medicine, Orthopaedics]
  systems: [Musculoskeletal system, Skin]
  stages: [Prevention, Treatment]
  patients: [Adults]
  boxes:
    start: [jts-pelvis-2026/p7-fixation]
    ready: [jts-pelvis-2026/p7-fixation]
    change: [jts-pelvis-2026/p7-fixation]
    long: [jts-pelvis-2026/p6-skin]
    check: [jts-pelvis-2026/p6-skin]
    damage: [jts-pelvis-2026/p6-pressure]
    fix: [jts-pelvis-2026/p6-pressure]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Preventing pressure injuries from a pelvic binder" }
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
  start["Pelvic binder in use"] --> ready{"Stable and fixation<br/>available?"}
  ready -->|yes| change["Move to external or definitive<br/>fixation as soon as possible"]
  ready -->|no| long{"Binder needed for<br/>more than 6 hours?"}
  long -->|yes| check["Check skin at least every 12 hours<br/>while maintaining pelvic reduction"]
  check --> damage{"Possible pressure injury?"}
  damage -->|yes| fix["Arrange external fixation<br/>to allow binder removal"]
  long -->|no| ready
  damage -->|no| ready
```

Point at a box to see its supporting recommendation.

Pressure injuries can occur early. The team maintains reduction and reapplies the binder during skin checks. JTS aims to replace the binder within 24 hours where feasible.
