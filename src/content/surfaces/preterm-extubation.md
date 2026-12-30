---
title: "Caffeine around extubation in preterm babies"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "How timing differs for a planned or unexpected removal of the breathing tube."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Preterm birth"}, {"name": "Mechanical ventilation"}]
  specialties: [Neonatology, Intensive care]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Newborns]
  boxes:
    age: [who-preterm-2022/B.5]
    advise: [who-preterm-2022/B.5]
    consider: [who-preterm-2022/B.5]
    plan: [who-preterm-2022/B.5]
    before: [who-preterm-2022/B.5]
    after: [who-preterm-2022/B.5]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Caffeine around extubation in preterm babies" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: trachea, label: Windpipe, latin: 'trachea', select: ['LOCAL:male:trachea'], view: front }
links:
  - { from: 'box:plan', to: trachea, type: shown-on-body }
---

```mermaid
flowchart TD
  age{"Born before 34 weeks?"}
  age -->|Yes| advise["Caffeine is recommended<br/>to support extubation"]
  age -->|No, born at 34 to under 37 weeks| consider["Individualise the decision<br/>Evidence is limited"]
  advise --> plan{"Planned extubation?"}
  consider -->|If caffeine chosen| plan
  plan -->|Yes| before["Suggested start<br/>24 hours before extubation"]
  plan -->|Unexpected| after["Suggested start as soon as possible<br/>within 6 hours after extubation"]
```

The timing comes from the panel’s remarks based on limited trial data. This is a guide to the indication and timing, not a dosing protocol or a test of readiness for extubation.
