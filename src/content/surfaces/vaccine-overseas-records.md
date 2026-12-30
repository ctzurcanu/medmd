---
title: "Vaccination after moving to Canada"
license: ogl-canada
diagram:
  summary: "Compare dated overseas doses against Canadian ages and intervals and review uncertain adoption records."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Immunisation"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-3-10/proof"]
    n1: ["cig-3-10/proof", "cig-3-10/adoption"]
    n2: ["cig-3-10/proof"]
    n3: ["cig-3-10/adoption"]
    n4: ["cig-3-10/proof"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Vaccination after moving to Canada" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Written overseas record with<br/>comparable ages and intervals?"}
    n1{"Internationally adopted child<br/>with concerns about protection?"}
    n2["Review gaps against the<br/>Canadian catch-up schedule"]
    n3["Review diphtheria and tetanus<br/>protection. Consider serology<br/>or revaccination"]
    n4["Count compatible doses and<br/>offer missing vaccines"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 -->|"Yes"| n3
    n1 -->|"No"| n4
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
