---
title: "Meningococcal vaccination from age two"
license: ogl-canada
diagram:
  summary: "Assess missed childhood protection and the adolescent dose. For younger children see the 2026 update."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Meningococcal disease"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Children", "Adolescents", "Adults"]
  boxes:
    n0: ["cig-4-13/a413meningococcalro1"]
    n1: ["cig-4-13/a413meningococcalro2"]
    n2: ["cig-4-13/a413meningococcalro2"]
    n3: ["cig-4-13/a413meningococcalro2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Meningococcal vaccination from age two" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Healthy person aged 2–24. Which<br/>age band?"}
    n1["Check the toddler dose. Offer<br/>catch-up if missed"]
    n2["Consider conjugate C if not<br/>vaccinated earlier"]
    n3["Ensure an adolescent dose even<br/>after infant vaccination.<br/>Follow local C or ACYW guidance"]
    n0 -->|"2–4 years"| n1
    n0 -->|"5–11 years"| n2
    n0 -->|"12–24 years"| n3
```

For younger children see the [2026 update for children under two](../meningococcal-under-two/).

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
