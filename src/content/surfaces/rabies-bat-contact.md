---
title: "Possible bat exposure in Canada"
license: ogl-canada
diagram:
  summary: "Decide when a bat encounter needs urgent public health assessment, even without a visible wound."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Rabies exposure"}]
  specialties: ["Infectious diseases", "Emergency medicine"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-4-18/a418rabiesbatcontac1"]
    n1: ["cig-4-18/a418rabiesbatcontac2"]
    n2: ["cig-4-18/a418rabiesbatcontac2"]
    n3: ["cig-4-18/a418rabiesbatcontac2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Possible bat exposure in Canada" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Skin contact with a live bat or<br/>saliva or neural material<br/>reaching mucosa or broken skin?"}
    n1["Urgent public health assessment<br/>for rabies prophylaxis"]
    n2{"Can contact be reliably<br/>excluded?"}
    n3["Room presence alone does not<br/>meet the exposure definition"]
    n0 -->|"Yes or possible"| n1
    n0 -->|"Bat in room only"| n2
    n2 -->|"No"| n1
    n2 -->|"Yes"| n3
```

For possible exposure, obtain urgent care even if there is no visible bite. See [rabies prophylaxis](../rabies-prophylaxis/).

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
