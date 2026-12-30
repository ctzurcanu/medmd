---
title: "Hepatitis A protection before exposure"
license: ogl-canada
diagram:
  summary: "Identify preventive indications and check for simultaneous hepatitis B vaccination needs."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hepatitis A"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-4-6/a46hepatitisapreex1"]
    n1: ["cig-4-6/a46hepatitisapreex2"]
    n2: ["cig-4-6/a46hepatitisapreex2"]
    n3: ["cig-4-6/a46hepatitisapreex2"]
    n4: ["cig-4-6/a46hepatitisapreex2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Hepatitis A protection before exposure" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Susceptible person with travel,<br/>liver disease or another<br/>pre-exposure indication?"}
    n1{"Hepatitis B vaccine also<br/>indicated?"}
    n2["Review the complete risk list<br/>before deciding"]
    n3["Consider combined vaccination<br/>if the schedule and product are<br/>suitable"]
    n4["Offer hepatitis A vaccination"]
    n0 -->|"Yes"| n1
    n0 -->|"Unclear"| n2
    n1 -->|"Yes"| n3
    n1 -->|"No"| n4
```

After an exposure use [hepatitis A contact management](../hepatitis-a-contact/).

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
