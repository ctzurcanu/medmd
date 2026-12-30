---
title: "RSV vaccination in adults"
license: ogl-canada
diagram:
  summary: "Identify adults recommended for a first RSV vaccine dose and those who may consider it."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Respiratory syncytial virus infection"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["cig-4-rsv/a4rsvrsvadultvaccina1"]
    n1: ["cig-4-rsv/a4rsvrsvadultvaccina2"]
    n2: ["cig-4-rsv/a4rsvrsvadultvaccina2"]
    n3: ["cig-4-rsv/a4rsvrsvadultvaccina2"]
    n4: ["cig-4-rsv/a4rsvrsvadultvaccina2"]
    n5: ["cig-4-rsv/a4rsvrsvadultvaccina2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "RSV vaccination in adults" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Age 75 or older, chronic care<br/>resident, dialysis, long-term<br/>oxygen or qualifying<br/>transplant?"}
    n1["Recommend one dose, ideally<br/>before RSV season"]
    n2{"Additional severe disease risk<br/>under List 2?"}
    n3{"Age?"}
    n4["Check local programme<br/>eligibility"]
    n5["Consider one dose after<br/>discussion"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 -->|"65–74"| n1
    n3 -->|"18–64"| n5
```

Qualifying transplants include lung transplant or a stem cell transplant within the past two years or with continuing immunosuppression. See the source for the complete risk list and community-specific recommendations.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
