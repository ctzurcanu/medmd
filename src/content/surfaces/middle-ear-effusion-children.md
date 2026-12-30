---
title: "Middle ear fluid without fever or earache"
license: za-ndoh
diagram:
  summary: "Recognise otitis media with effusion and identify children who need referral before routine review."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Otitis media with effusion" }]
  specialties: ["Paediatrics", "Otorhinolaryngology"]
  systems: ["Sense organs"]
  stages: ["Diagnosis", "Follow-up"]
  patients: ["Children"]
  boxes:
    start: [za-paediatric-2026/effusion]
    counsel: [za-paediatric-2026/effusion-care]
    duration: [za-paediatric-2026/effusion-late]
    both: [za-paediatric-2026/effusion-late]
    delay: [za-paediatric-2026/effusion-early]
    refer: [za-paediatric-2026/effusion-early]
    review: [za-paediatric-2026/effusion-care]
    persists: [za-paediatric-2026/effusion-late]
    finish: [za-paediatric-2026/effusion-late]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Middle ear fluid without fever or earache" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: drum, label: "Eardrum", select: ["ZA:collection:Tympanic membrane"], view: front }
links:
  - { from: 'box:start', to: drum, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child with middle ear effusion"]
  counsel["Explain usual recovery without antibiotics or antihistamines"]
  duration{"Present for more than 3 months?"}
  both["Arrange hearing tests and ENT review"]
  delay{"Speech delay or poor school performance?"}
  refer["Refer without waiting for routine review"]
  review["Review at 12 weeks"]
  persists{"Fluid persists beyond 3 months?"}
  finish["Duration criterion for referral unmet"]
  start --> counsel
  counsel --> duration
  duration -->|Yes| both
  duration -->|No| delay
  delay -->|Yes| refer
  delay -->|No| review
  review --> persists
  persists -->|Yes| both
  persists -->|No| finish
```

South African paediatric hospital guidance. For an intact eardrum without acute ear pain or fever. Features that support effusion include bubbles or a fluid level behind the eardrum. Other supporting signs include an abnormal colour, opacity and reduced movement. ENT means ear, nose and throat.
