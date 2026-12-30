---
title: "Live vaccines during hospital admission"
license: ogl-canada
diagram:
  summary: "Check eligibility and manage the risk to severely immunocompromised patients on the same unit."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Immunisation"}]
  specialties: ["Infection control", "Public health"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-3-6/a36vaccinehospital1"]
    n1: ["cig-3-6/a36vaccinehospital2"]
    n2: ["cig-3-6/a36vaccinehospital2"]
    n3: ["cig-3-6/a36vaccinehospital2"]
    n4: ["cig-3-6/a36vaccinehospital2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Live vaccines during hospital admission" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Live vaccine under<br/>consideration. Is the intended<br/>recipient immunocompromised?"}
    n1["Check specialist guidance<br/>before proceeding"]
    n2{"Review exposure risks with<br/>infection control. Which live<br/>vaccine?"}
    n3["Assess risk from shedding or a<br/>vaccine-related rash"]
    n4["Avoid close contact with<br/>severely immunocompromised<br/>patients for at least 2 weeks"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Rotavirus or varicella"| n3
    n2 -->|"Nasal influenza"| n4
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
