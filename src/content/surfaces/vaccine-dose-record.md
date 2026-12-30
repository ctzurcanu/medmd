---
title: "Documenting a vaccination"
license: ogl-canada
diagram:
  summary: "Make each dose traceable across patient, provider and immunisation registry records."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Immunisation"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-1-12/what"]
    n1: ["cig-1-12/where"]
    n2: ["cig-1-12/where"]
    n3: ["cig-1-12/where"]
    n4: ["cig-1-12/where"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Documenting a vaccination" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Document date, product, dose,<br/>site, route, lot, expiry and<br/>provider"]
    n1["Update personal and clinical<br/>records, including relevant<br/>test results"]
    n2{"Provincial or territorial<br/>registry available?"}
    n3["Submit the dose to the registry<br/>too"]
    n4["Retain both records for future<br/>visits"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
