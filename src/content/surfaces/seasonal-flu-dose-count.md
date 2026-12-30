---
title: "Number of seasonal influenza doses"
license: ogl-canada
diagram:
  summary: "Determine how prior vaccination affects the number of influenza doses a child needs this season."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Influenza"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Infants", "Children", "Adults"]
  boxes:
    n0: ["cig-4-10/a410seasonalfludose1"]
    n1: ["cig-4-10/a410seasonalfludose2"]
    n2: ["cig-4-10/a410seasonalfludose2"]
    n3: ["cig-4-10/a410seasonalfludose2"]
    n4: ["cig-4-10/a410seasonalfludose2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Number of seasonal influenza doses" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Age at assessment?"}
    n1["Too young for direct influenza<br/>vaccination"]
    n2{"Any seasonal influenza dose<br/>before this season?"}
    n3["One dose this season"]
    n4["Two doses at least 4 weeks<br/>apart"]
    n0 -->|"Under 6 months"| n1
    n0 -->|"6 months to under 9 years"| n2
    n0 -->|"9 years or older"| n3
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
