---
title: "Adult polio vaccination"
license: ogl-canada
diagram:
  summary: "Distinguish a missing primary series from the lifetime booster for increased exposure."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Poliomyelitis"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["cig-4-17/a417poliovaccineadu1"]
    n1: ["cig-4-17/a417poliovaccineadu2"]
    n2: ["cig-4-17/a417poliovaccineadu2"]
    n3: ["cig-4-17/a417poliovaccineadu2"]
    n4: ["cig-4-17/a417poliovaccineadu2"]
    n5: ["cig-4-17/a417poliovaccineadu2"]
    n6: ["cig-4-17/a417poliovaccineadu2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Adult polio vaccination" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Primary polio series complete?"}
    n1{"Increased exposure risk?"}
    n2{"Starting a tetanus series or<br/>increased polio exposure?"}
    n3["Offer a single lifetime booster<br/>if not already given"]
    n4["No increased-risk booster<br/>indicated"]
    n5["Arrange the three-dose<br/>inactivated vaccine series"]
    n6["Coordinate with tetanus and<br/>diphtheria booster visits"]
    n0 -->|"Yes"| n1
    n0 -->|"Never vaccinated"| n2
    n1 -->|"Yes"| n3
    n1 -->|"No"| n4
    n2 -->|"Yes"| n5
    n2 -->|"No"| n6
```

For completed or absent primary vaccination. For interrupted courses see [delayed vaccination](../vaccine-delayed-series/).

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
