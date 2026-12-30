---
title: "Completing mpox vaccination"
license: ogl-canada
diagram:
  summary: "Check the second dose after starting the Canadian non-replicating mpox vaccine series."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Mpox"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["cig-4-21/a421mpoxvaccinecomp1"]
    n1: ["cig-4-21/a421mpoxvaccinecomp2"]
    n2: ["cig-4-21/a421mpoxvaccinecomp2"]
    n3: ["cig-4-21/a421mpoxvaccinecomp2"]
    n4: ["cig-4-21/a421mpoxvaccinecomp2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Completing mpox vaccination" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"One dose received. Has mpox<br/>developed since exposure?"}
    n1["Arrange clinical assessment<br/>before scheduling another dose"]
    n2{"At least 28 days since dose<br/>one?"}
    n3["Offer the second dose even if<br/>late or exposure has ended"]
    n4["Schedule dose two at least 28<br/>days after dose one"]
    n0 -->|"Yes or suspected"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

For adults without previous smallpox immunisation. See [mpox contact assessment](../mpox-contact/) for first-dose decisions.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
