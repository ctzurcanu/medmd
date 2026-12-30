---
title: "HIV viral suppression and sexual transmission"
license: ogl-canada
diagram:
  summary: "Explain when Undetectable = Untransmittable applies and how viral load monitoring supports counselling."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "HIV infection" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Prevention", "Follow-up"]
  patients: ["Adults", "Adolescents"]
  boxes:
    start: [phac-stbbi-management-2025/scope]
    route: [phac-stbbi-management-2025/scope]
    other: [phac-stbbi-management-2025/scope]
    art: [phac-stbbi-management-2025/suppressed]
    level: [phac-stbbi-management-2025/measure, phac-stbbi-management-2025/suppressed]
    yes: [phac-stbbi-management-2025/suppressed]
    review: [phac-stbbi-management-2025/support, phac-stbbi-management-2025/measure]
    monitor: [phac-stbbi-management-2025/measure]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "HIV viral suppression and sexual transmission" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Discuss HIV transmission"]
  route{"Question about sex?"}
  other["Use separate advice for equipment sharing or perinatal exposure"]
  art{"Taking ART consistently?"}
  level{"Viral load maintained below 200 copies per mL?"}
  yes["HIV cannot be passed on through sex"]
  review["Review adherence and viral load with the HIV team"]
  monitor["Continue monitoring, usually every 4 to 6 months"]
  start --> route
  route -->|No| other
  route -->|Yes| art
  art -->|No or unsure| review
  art -->|Yes| level
  level -->|No or unsure| review
  level -->|Yes| yes
  yes --> monitor
```

PHAC uses a sustained viral load below 200 copies per millilitre of blood in a person taking antiretroviral therapy (ART) as prescribed. This conclusion concerns sexual transmission of HIV only. Other sexually transmitted infections require separate prevention.
