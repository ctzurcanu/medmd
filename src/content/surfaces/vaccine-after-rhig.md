---
title: "Postpartum vaccination after Rh immunoglobulin"
license: ogl-canada
diagram:
  summary: "Weigh the risk of missed protection against reduced response to MMR or varicella vaccine."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Immunisation"}]
  specialties: ["Obstetrics", "Public health"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Postpartum women"]
  boxes:
    n0: ["cig-1-11/rh", "cig-1-11/early"]
    n1: ["cig-1-11/early"]
    n2: ["cig-1-11/early"]
    n3: ["cig-1-11/early"]
    n4: ["cig-1-11/early"]
    n5: ["cig-1-11/early"]
    n6: ["cig-1-11/rh"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Postpartum vaccination after Rh immunoglobulin" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Vaccinated within 14 days<br/>before Rh immunoglobulin?"}
    n1{"Check antibodies after 3<br/>months. Still susceptible?"}
    n2{"Exposure, near-term pregnancy<br/>or missed follow-up likely?"}
    n3["Revaccinate if eligible"]
    n4["Response documented"]
    n5["Consider vaccination before<br/>discharge"]
    n6["Generally wait 3 months before<br/>vaccination"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 -->|"Yes"| n3
    n1 -->|"No"| n4
    n2 -->|"Yes"| n5
    n2 -->|"No"| n6
    n5 --> n1
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
