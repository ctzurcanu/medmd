---
title: "A second annual COVID-19 dose in Canada"
license: ogl-canada
diagram:
  summary: "Check who should receive or may consider a second dose in the same year under the autumn 2026 guidance."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "COVID-19"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children", "Infants"]
  boxes:
    n0: ["cig-4-26/a426covidsecondannu1"]
    n1: ["cig-4-26/a426covidsecondannu2"]
    n2: ["cig-4-26/a426covidsecondannu2"]
    n3: ["cig-4-26/a426covidsecondannu2"]
    n4: ["cig-4-26/a426covidsecondannu2"]
    n5: ["cig-4-26/a426covidsecondannu2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "A second annual COVID-19 dose in Canada" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Age 80 or older, qualifying<br/>residential care or moderate to<br/>severe immune compromise?"}
    n1["Recommend a second annual dose<br/>at least 3 months after the<br/>previous dose"]
    n2{"Age 65–79?"}
    n3{"Underlying medical risk of<br/>severe illness?"}
    n4["No routine second dose under<br/>these criteria"]
    n5["May choose a second dose at<br/>least 3 months after the<br/>previous dose"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 -->|"Yes"| n1
    n3 -->|"No"| n5
```

For people aged six months or older who have completed primary vaccination. Seasonal guidance may change.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
