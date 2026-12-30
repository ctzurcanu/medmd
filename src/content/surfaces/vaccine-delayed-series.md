---
title: "An interrupted vaccination series"
license: ogl-canada
diagram:
  summary: "Identify courses that need special handling after a missed dose, including post-exposure rabies vaccination."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Immunisation"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-1-10/late", "cig-1-10/rabies"]
    n1: ["cig-1-10/rabies"]
    n2: ["cig-1-10/late"]
    n3: ["cig-1-10/late"]
    n4: ["cig-1-10/rabies"]
    n5: ["cig-1-10/rabies"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "An interrupted vaccination series" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Which series was interrupted?"}
    n1{"Give the missed dose promptly<br/>and resume. Is the response in<br/>doubt?"}
    n2["Check the product and length of<br/>the gap before continuing"]
    n3["Check age and schedule. Usually<br/>continue without restarting"]
    n4["Arrange serology 7–14 days<br/>after the last dose"]
    n5["Complete every scheduled dose"]
    n0 -->|"Rabies after exposure"| n1
    n0 -->|"Oral typhoid or cholera"| n2
    n0 -->|"Other vaccines"| n3
    n1 -->|"Yes"| n4
    n1 -->|"No"| n5
```

See also [oral typhoid vaccination](../typhoid-series/) and [oral cholera vaccination](../cholera-series/).

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
