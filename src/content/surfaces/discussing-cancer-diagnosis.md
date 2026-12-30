---
title: "Discussing a new cancer diagnosis"
license: nci-text
diagram:
  summary: "Use the patient’s understanding and information preferences to shape the discussion."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Cancer diagnosis" }]
  specialties: [Oncology]
  systems: [Whole body]
  stages: [Diagnosis, Follow-up]
  patients: [Adults]
  boxes:
    start: [nci-communication-hp/perspective]
    understanding: [nci-communication-hp/perspective]
    correct: [nci-communication-hp/perspective]
    share: [nci-communication-hp/communication]
    plan: [nci-communication-hp/communication]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Discussing a new cancer diagnosis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["New cancer diagnosis<br/>Ask what the patient understands"] --> understanding{"Any misunderstandings?"}
  understanding -->|yes| correct["Clarify the facts"]
  understanding -->|no| share["Agree how much detail to discuss<br/>and explain in familiar language"]
  correct --> share
  share --> plan["Respond to emotion and<br/>set out the follow-up plan"]
```

Point at a box to see its supporting recommendation.

This is a communication aid. Ask the person what they want to know even when the clinical situation is familiar to the team.
