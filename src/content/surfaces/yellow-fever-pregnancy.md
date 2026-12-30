---
title: "Yellow fever vaccination in pregnancy"
license: ogl-canada
diagram:
  summary: "Assess whether unavoidable travel justifies individual consideration of a live vaccine."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Yellow fever"}]
  specialties: ["Travel medicine", "Obstetrics"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["cig-3-4/a34yellowfeverpreg1"]
    n1: ["cig-3-4/a34yellowfeverpreg2"]
    n2: ["cig-3-4/a34yellowfeverpreg2"]
    n3: ["cig-3-4/a34yellowfeverpreg2"]
    n4: ["cig-3-4/a34yellowfeverpreg2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Yellow fever vaccination in pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"High-risk destination and<br/>travel cannot be postponed?"}
    n1{"Can a high level of mosquito<br/>protection be maintained?"}
    n2["Generally avoid vaccination and<br/>review the travel plan"]
    n3["Seek specialist benefit and<br/>risk assessment"]
    n4["If vaccinated consider checking<br/>the antibody response"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
