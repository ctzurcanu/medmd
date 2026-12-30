---
title: "Loss of suction over an open abdomen or chest"
license: us-government-work
diagram:
  summary: "Distinguish temporary cavity closure from a dressing over closed abdominal fascia."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Open abdomen" }, { name: "Open chest wound" }]
  specialties: [Surgery, Intensive care]
  systems: [Skin, Respiratory system, Digestive system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [jts-negative-pressure-wound-2025/p5-depth]
    site: [jts-negative-pressure-wound-2025/p5-depth]
    abdomen: [jts-negative-pressure-wound-2025/p10-abdomen]
    chest: [jts-negative-pressure-wound-2025/p11-chest]
    closed: [jts-negative-pressure-wound-2025/p8-incision]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Loss of suction over an open abdomen or chest" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Negative pressure dressing fails<br/>during critical care air transport"] --> site{"What does the<br/>dressing cover?"}
  site -->|open abdomen| abdomen["Urgently repair in place<br/>Do not remove the closure"]
  site -->|open chest| chest["Troubleshoot in place<br/>Check all drain outputs hourly"]
  site -->|closed abdominal fascia| closed["If suction cannot be restored,<br/>use the agreed alternative plan"]
```

Point at a box to see its supporting recommendation.

The Critical Care Air Transport Team (CCATT) cautions that a leaking temporary abdominal closure can lead to evisceration. Avoid removing or replacing open chest and abdominal closures in flight.
