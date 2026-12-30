---
title: "Inadequate response to hepatitis B vaccination"
license: ogl-canada
diagram:
  summary: "Review indicated post-series testing in a high-risk patient before offering a repeat course."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hepatitis B"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-4-7/a47hepatitisbvacci1"]
    n1: ["cig-4-7/a47hepatitisbvacci2"]
    n2: ["cig-4-7/a47hepatitisbvacci2"]
    n3: ["cig-4-7/a47hepatitisbvacci2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Inadequate response to hepatitis B vaccination" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"High-risk person with indicated<br/>testing after the initial<br/>course. Anti-HBs at least 10<br/>IU/L?"}
    n1["Review immune and kidney<br/>status. No routine booster for<br/>an immunocompetent responder"]
    n2{"Give a second course. Still<br/>below 10 IU/L after three<br/>further doses?"}
    n3["Discuss nonresponse, exposure<br/>plans and other risk reduction"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n1
```

For planned response assessment after vaccination. A recent exposure or a newborn at risk requires its own protocol.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
