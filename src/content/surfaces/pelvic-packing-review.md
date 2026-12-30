---
title: "Monitoring after pelvic packing"
license: us-government-work
diagram:
  summary: "Assess ongoing instability and time pack removal in intensive care."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Pelvic fracture" }, { name: "Haemorrhagic shock" }]
  specialties: [Intensive care, Surgery, Orthopaedics]
  systems: [Musculoskeletal system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [jts-pelvis-2026/p6-postpacking]
    check: [jts-pelvis-2026/p6-postpacking]
    arterial: [jts-pelvis-2026/p6-arterial]
    referral: [jts-pelvis-2026/p6-arterial]
    complete: [jts-pelvis-2026/p6-removal]
    remove: [jts-pelvis-2026/p6-removal]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Monitoring after pelvic packing" }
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
  start["After preperitoneal pelvic packing,<br/>monitor circulation in intensive care"] --> check{"Stable after<br/>adequate packing?"}
  check -->|no| arterial["Suspect ongoing arterial bleeding"]
  arterial --> referral["Seek urgent bleeding control,<br/>including interventional radiology"]
  check -->|yes| complete{"Resuscitation complete?"}
  complete -->|yes| remove["Remove the packs<br/>within 48 hours"]
  complete -->|no| start
```

Point at a box to see its supporting recommendation.

The 48-hour limit concerns pack removal. Persistent instability requires urgent assessment for ongoing bleeding.
