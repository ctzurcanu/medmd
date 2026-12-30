---
title: "Non-live vaccines during blood cancer care"
license: ogl-canada
diagram:
  summary: "Coordinate routine non-live vaccines with immunosuppressive treatment and review doses given during therapy."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Haematological malignancy"}]
  specialties: ["Haematology", "Oncology"]
  systems: ["Blood", "Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-3-8/a38vaccinesbloodca1"]
    n1: ["cig-3-8/a38vaccinesbloodca2"]
    n2: ["cig-3-8/a38vaccinesbloodca2"]
    n3: ["cig-3-8/a38vaccinesbloodca2"]
    n4: ["cig-3-8/a38vaccinesbloodca2"]
    n5: ["cig-3-8/a38vaccinesbloodca2"]
    n6: ["cig-3-8/a38vaccinesbloodca2"]
    n7: ["cig-3-8/a38vaccinesbloodca2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Non-live vaccines during blood cancer care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Can non-live vaccination<br/>precede therapy by at least 2<br/>weeks?"}
    n1["Complete appropriate doses<br/>before treatment"]
    n2{"Imminent exposure risk?"}
    n3["Seek timely specialist advice"]
    n4["Aim for the least<br/>immunosuppressed period"]
    n5{"For doses during treatment,<br/>adequate antibody response<br/>demonstrated?"}
    n6["No repeat needed for that<br/>response"]
    n7["Plan repeat vaccination after<br/>immune recovery"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n5
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Stem cell transplantation requires a separate revaccination schedule.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
