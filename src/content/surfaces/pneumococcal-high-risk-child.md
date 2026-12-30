---
title: "Pneumococcal catch-up in higher-risk children"
license: ogl-canada
diagram:
  summary: "Assess previous conjugate products and intervals when a child at increased risk needs a vaccination review."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pneumococcal disease"}]
  specialties: ["Paediatrics", "Public health"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Infants", "Children"]
  boxes:
    n0: ["cig-4-16/a416pneumococcalhig1"]
    n1: ["cig-4-16/a416pneumococcalhig2"]
    n2: ["cig-4-16/a416pneumococcalhig2"]
    n3: ["cig-4-16/a416pneumococcalhig2"]
    n4: ["cig-4-16/a416pneumococcalhig2"]
    n5: ["cig-4-16/a416pneumococcalhig2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Pneumococcal catch-up in higher-risk children" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Child aged at least 12 months<br/>at increased risk. Course<br/>complete?"}
    n1{"20-valent conjugate dose after<br/>12 months of age?"}
    n2["Use age and dose history in<br/>Table 4"]
    n3["No extra 20-valent dose needed"]
    n4{"Completed a 13- or 15-valent<br/>course?"}
    n5["Give one 20-valent dose after<br/>at least 8 weeks. Allow a year<br/>after any 23-valent dose"]
    n0 -->|"Yes"| n1
    n0 -->|"No or unclear"| n2
    n1 -->|"Yes"| n3
    n1 -->|"No"| n4
    n4 -->|"Yes"| n5
    n4 -->|"Other"| n2
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
