---
title: "External anogenital warts in adults"
license: ogl-canada
diagram:
  summary: "Choose between observation, treatment by a clinician and treatment at home using Canadian guidance."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Anogenital warts" }]
  specialties: ["Sexual health", "Dermatology"]
  systems: ["Skin", "Reproductive system"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults"]
  boxes:
    start: [phac-warts-treatment-2024/goals]
    prefer: [phac-warts-treatment-2024/choice]
    wait: [phac-warts-treatment-2024/choice, phac-warts-treatment-2024/goals]
    preg: [phac-warts-treatment-2024/pregnancy]
    clinic: [phac-warts-treatment-2024/pregnancy]
    suit: [phac-warts-treatment-2024/home, phac-warts-treatment-2024/choice]
    reach: [phac-warts-treatment-2024/home]
    provider: [phac-warts-treatment-2024/home]
    self: [phac-warts-treatment-2024/home]
    check: [phac-warts-treatment-2024/review]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "External anogenital warts in adults" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: skin, label: "Skin", select: ["FMA7163"], view: front, skin: true }
links:
  - { from: 'box:start', to: skin, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Explain symptom relief, HPV persistence and recurrence"]
  prefer{"Treat now?"}
  wait["Observe by agreement"]
  preg{"Pregnant?"}
  clinic["Prefer cryotherapy or trichloroacetic acid"]
  suit{"Home treatment suitable and preferred?"}
  reach{"Can reach all warts and follow directions?"}
  provider["Discuss clinician treatment"]
  self["Guide home treatment"]
  check["Review response and side effects after several weeks"]
  start --> prefer
  prefer -->|No| wait
  prefer -->|Yes| preg
  preg -->|Yes| clinic
  preg -->|No| suit
  suit -->|No| provider
  suit -->|Yes| reach
  reach -->|No| provider
  reach -->|Yes| self
  self --> check
```

For adults with typical, limited external warts. Warts inside the vagina or anus, on the cervix or at the urethral opening require a different approach. Refer extensive, unusual or treatment-resistant lesions for expert assessment.
