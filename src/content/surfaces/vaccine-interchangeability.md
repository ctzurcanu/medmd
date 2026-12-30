---
title: "When a vaccine brand changes"
license: ogl-canada
diagram:
  summary: "Check product compatibility if the previous brand is unavailable and verify the correct diluent."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Immunisation"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-1-7/brand"]
    n1: ["cig-1-7/brand"]
    n2: ["cig-1-7/switch"]
    n3: ["cig-1-7/switch"]
    n4: ["cig-1-7/brand", "cig-1-7/switch"]
    n5: ["cig-1-7/switch"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When a vaccine brand changes" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Previous brand available and<br/>appropriate?"}
    n1["Prefer the same product"]
    n2{"Do vaccine-specific<br/>recommendations support<br/>interchange?"}
    n3["If reconstitution is needed,<br/>verify the<br/>manufacturer-approved diluent"]
    n4["Use a compatible alternative<br/>without unnecessary delay"]
    n5["Resolve compatibility before<br/>substitution"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 --> n3
    n2 -->|"Yes"| n4
    n2 -->|"Unclear"| n5
    n4 --> n3
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
