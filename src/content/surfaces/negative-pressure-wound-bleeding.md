---
title: "Bloody drainage from a limb wound under negative pressure"
license: us-government-work
diagram:
  summary: "Identify possible vascular repair failure and recognise when even small amounts of blood warrant urgent attention."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Traumatic wound" }, { name: "Haemorrhage" }]
  specialties: [Surgery, Intensive care]
  systems: [Skin, Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [jts-negative-pressure-wound-2025/p8-drainage]
    repair: [jts-negative-pressure-wound-2025/p9-vascular]
    urgent: [jts-negative-pressure-wound-2025/p9-vascular]
    rapid: [jts-negative-pressure-wound-2025/p9-rapid]
    emergency: [jts-negative-pressure-wound-2025/p9-rapid]
    minor: [jts-negative-pressure-wound-2025/p10-small]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Bloody drainage from a limb wound under negative pressure" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["New blood in negative pressure<br/>drainage from a limb wound"] --> rapid{"Rapid filling with blood?"}
  rapid -->|yes| emergency["Apply direct pressure, stop suction<br/>and call for help immediately"]
  rapid -->|no| repair{"Vascular repair<br/>underneath?"}
  repair -->|yes| urgent["Emergency assessment for<br/>possible repair failure"]
  emergency -->|repair underneath| urgent
  repair -->|no, scant blood| minor["Monitor amount and appearance<br/>Escalate persistent active bleeding"]
```

Point at a box to see its supporting recommendation.

This Critical Care Air Transport Team (CCATT) chart concerns limb wounds only. Any new or persistent bleeding over a vascular repair needs emergency attention, regardless of volume. Monitor wound drainage hourly and report changes.
