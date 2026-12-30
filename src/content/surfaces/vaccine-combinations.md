---
title: "Choosing a combination vaccine"
license: ogl-canada
diagram:
  summary: "Check licensed combinations and weigh any extra antigens against the benefit of combined administration."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Immunisation"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-1-6/combine"]
    n1: ["cig-1-6/extra"]
    n2: ["cig-1-6/combine"]
    n3: ["cig-1-6/extra"]
    n4: ["cig-1-6/combine"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Choosing a combination vaccine" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Licensed combination or mixing<br/>explicitly permitted?"}
    n1{"Does the combination include an<br/>unneeded antigen?"}
    n2["Keep the preparations separate"]
    n3["Check recent doses and discuss<br/>risks and alternatives before<br/>deciding"]
    n4["Confirm the schedule for each<br/>component"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 -->|"Yes"| n3
    n1 -->|"No"| n4
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
