---
title: "Japanese encephalitis booster decisions"
license: ogl-canada
diagram:
  summary: "Check continued exposure and the time since a primary course or previous booster."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Japanese encephalitis"}]
  specialties: ["Travel medicine", "Public health"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-4-11/a411japaneseencepha1"]
    n1: ["cig-4-11/a411japaneseencepha2"]
    n2: ["cig-4-11/a411japaneseencepha2"]
    n3: ["cig-4-11/a411japaneseencepha2"]
    n4: ["cig-4-11/a411japaneseencepha2"]
    n5: ["cig-4-11/a411japaneseencepha2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Japanese encephalitis booster decisions" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Exposure risk continues and<br/>protection is desired. Prior<br/>booster?"}
    n1["Consider a second booster if<br/>more than 10 years have elapsed"]
    n2{"Age 65 or older?"}
    n3["Consider a first booster before<br/>12 months"]
    n4["Consider a first booster at<br/>12–24 months"]
    n5["If overdue beyond 24 months,<br/>resume without repeating the<br/>primary series"]
    n0 -->|"Yes, one"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n5
    n4 --> n5
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
