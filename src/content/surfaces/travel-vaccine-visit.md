---
title: "Reviewing vaccination before travel"
license: ogl-canada
diagram:
  summary: "Use itinerary, work and available time to assess vaccination needs."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Travel health"}]
  specialties: ["Travel medicine", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-3-9/a39travelvaccinevi1"]
    n1: ["cig-3-9/a39travelvaccinevi2"]
    n2: ["cig-3-9/a39travelvaccinevi2"]
    n3: ["cig-3-9/a39travelvaccinevi2"]
    n4: ["cig-3-9/a39travelvaccinevi2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reviewing vaccination before travel" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Review health, records,<br/>itinerary, activities and entry<br/>rules. Working abroad?"}
    n1["Include occupational exposure<br/>risks"]
    n2{"Check routine and travel doses.<br/>Time to complete normally?"}
    n3["Arrange indicated doses on the<br/>usual schedule"]
    n4["Check authorised accelerated<br/>options, minimum ages and<br/>intervals"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
