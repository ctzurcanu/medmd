---
title: "Checking a negative pressure wound dressing before transfer"
license: us-government-work
diagram:
  summary: "Check the seal and identify trapped fluid before critical care transport."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Traumatic wound" }]
  specialties: [Surgery, Intensive care]
  systems: [Skin]
  stages: [Prevention, Follow-up]
  patients: [Adults]
  boxes:
    start: [jts-negative-pressure-wound-2025/p5-wound]
    firm: [jts-negative-pressure-wound-2025/p5-seal]
    repair: [jts-negative-pressure-wound-2025/p5-seal]
    fluid: [jts-negative-pressure-wound-2025/p6-trapped]
    correct: [jts-negative-pressure-wound-2025/p6-trapped]
    risk: [jts-negative-pressure-wound-2025/p6-edges]
    reinforce: [jts-negative-pressure-wound-2025/p6-edges]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Checking a negative pressure wound dressing before transfer" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Identify the wound and the purpose<br/>of the negative pressure dressing"] --> firm{"Firm under suction<br/>with sealed edges?"}
  firm -->|no| repair["Inspect and repair the seal<br/>with the surgeon if available"]
  firm -->|yes| fluid{"Undrained fluid<br/>beneath the dressing?"}
  repair --> fluid
  fluid -->|yes| correct["Address fluid accumulation<br/>before the seal lifts"]
  fluid -->|no| risk["Inspect edges at hair,<br/>skin folds and creases"]
  correct --> risk
  risk --> reinforce["Reinforce areas at risk of leaking"]
```

Point at a box to see its supporting recommendation.

The Critical Care Air Transport Team (CCATT) advises identifying whether the fascia is closed. A temporary abdominal closure protects the abdominal contents and requires special care.
