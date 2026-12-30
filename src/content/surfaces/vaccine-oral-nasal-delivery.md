---
title: "Incomplete oral or nasal vaccine delivery"
license: ogl-canada
diagram:
  summary: "Decide what to do after spitting or sneezing and when nasal congestion may impair delivery."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Immunisation"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-1-8/a18vaccineoralnasa1"]
    n1: ["cig-1-8/a18vaccineoralnasa2"]
    n2: ["cig-1-8/a18vaccineoralnasa2"]
    n3: ["cig-1-8/a18vaccineoralnasa2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Incomplete oral or nasal vaccine delivery" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"What happened at vaccination?"}
    n1["Do not give a replacement oral<br/>dose"]
    n2["No repeat needed for sneezing<br/>alone"]
    n3["Consider inactivated flu<br/>vaccine or defer nasal<br/>vaccination until better"]
    n0 -->|"Spat out an oral dose"| n1
    n0 -->|"Sneezed just after nasal dose"| n2
    n0 -->|"Blocked nose before nasal dose"| n3
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
