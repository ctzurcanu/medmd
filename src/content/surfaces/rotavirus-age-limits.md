---
title: "Age limits for rotavirus vaccine"
license: ogl-canada
diagram:
  summary: "Distinguish a planned first dose from a first dose already given too late."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Rotavirus infection"}]
  specialties: ["Paediatrics", "Public health"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Infants"]
  boxes:
    n0: ["cig-4-19/a419rotavirusagelim1"]
    n1: ["cig-4-19/a419rotavirusagelim2"]
    n2: ["cig-4-19/a419rotavirusagelim2"]
    n3: ["cig-4-19/a419rotavirusagelim2"]
    n4: ["cig-4-19/a419rotavirusagelim2"]
    n5: ["cig-4-19/a419rotavirusagelim2"]
    n6: ["cig-4-19/a419rotavirusagelim2"]
    n7: ["cig-4-19/a419rotavirusagelim2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Age limits for rotavirus vaccine" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"After screening, has a first<br/>dose already been given?"}
    n1{"Age today?"}
    n2{"Age at first dose?"}
    n3["Wait until 6 weeks"]
    n4["Start the indicated series"]
    n5["Do not initiate"]
    n6["Use product schedule and finish<br/>before 8 months"]
    n7["After a late first dose, finish<br/>before 8 months with at least 4<br/>weeks between doses"]
    n0 -->|"No"| n1
    n0 -->|"Yes"| n2
    n1 -->|"Under 6 weeks"| n3
    n1 -->|"6 to under 15 weeks"| n4
    n1 -->|"15 weeks or older"| n5
    n2 -->|"6 to under 15 weeks"| n6
    n2 -->|"15 weeks or older"| n7
```

For eligible infants. Check any dose given before the minimum age with the immunisation service. Counsel caregivers about intussusception and the need for urgent care if symptoms develop.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
