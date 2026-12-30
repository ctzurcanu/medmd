---
title: "Meningococcal protection before age two"
license: ogl-canada
diagram:
  summary: "Apply the quadrivalent recommendation and check the age at any previous group C dose."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Meningococcal disease"}]
  specialties: ["Paediatrics", "Public health"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Infants", "Children"]
  boxes:
    n0: ["cig-men/amenmeningococcalun1"]
    n1: ["cig-men/amenmeningococcalun2"]
    n2: ["cig-men/amenmeningococcalun2"]
    n3: ["cig-men/amenmeningococcalun2"]
    n4: ["cig-men/amenmeningococcalun2"]
    n5: ["cig-men/amenmeningococcalun2"]
    n6: ["cig-men/amenmeningococcalun2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Meningococcal protection before age two" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Child aged 6 weeks to 23<br/>months. High medical or<br/>exposure risk?"}
    n1["Use the high-risk quadrivalent<br/>ACYW schedule"]
    n2{"Reached 12 months?"}
    n3{"Conjugate C or ACYW already<br/>given at 12–23 months?"}
    n4["Check local infant programme<br/>and plan the 12–23 month dose"]
    n5["No extra dose just for the<br/>change in routine programme"]
    n6["Give one quadrivalent dose even<br/>after doses before age one"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 -->|"Yes"| n5
    n3 -->|"No"| n6
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
