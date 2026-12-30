---
title: "First Hib vaccination at different ages"
license: ogl-canada
diagram:
  summary: "Determine how many doses a healthy child needs when first receiving Hib vaccine."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Haemophilus influenzae type b infection"}]
  specialties: ["Paediatrics", "Public health"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Infants", "Children"]
  boxes:
    n0: ["cig-4-5/a45hibagecatchup1"]
    n1: ["cig-4-5/a45hibagecatchup2"]
    n2: ["cig-4-5/a45hibagecatchup2"]
    n3: ["cig-4-5/a45hibagecatchup2"]
    n4: ["cig-4-5/a45hibagecatchup2"]
    n5: ["cig-4-5/a45hibagecatchup2"]
    n6: ["cig-4-5/a45hibagecatchup2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "First Hib vaccination at different ages" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Age at first Hib dose?"}
    n1["Three doses two months apart"]
    n2["Two doses two months apart"]
    n3["One initial dose"]
    n4["One dose"]
    n5["No routine series for healthy<br/>children. Review special risks"]
    n6["Booster at age 12 months or<br/>later and at least 2 months<br/>after the prior dose"]
    n0 -->|"2–6 months"| n1
    n0 -->|"7–11 months"| n2
    n0 -->|"12–14 months"| n3
    n0 -->|"15–59 months"| n4
    n0 -->|"5 years or older"| n5
    n1 --> n6
    n2 --> n6
    n3 --> n6
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
