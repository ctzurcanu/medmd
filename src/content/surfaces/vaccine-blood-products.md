---
title: "MMR or varicella vaccination around blood products"
license: ogl-canada
diagram:
  summary: "Check the timing of antibodies and live vaccines, including when a vaccine dose may need repeating."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Immunisation"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-1-11/product"]
    n1: ["cig-1-11/mmr"]
    n2: ["cig-1-11/product"]
    n3: ["cig-1-11/mmr"]
    n4: ["cig-1-11/mmr"]
    n5: ["cig-1-11/mmr"]
    n6: ["cig-1-11/mmr"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "MMR or varicella vaccination around blood products" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Interfering antibody product<br/>with MMR, MMRV or varicella<br/>vaccine?"}
    n1{"Which came first?"}
    n2["No extra interval for washed<br/>red cells or RSV monoclonal<br/>antibodies"]
    n3{"Less than 14 days before the<br/>product?"}
    n4["Use the product and dose<br/>interval in Table 1. Give or<br/>repeat vaccine when eligible"]
    n5["Usual antibody spacing met"]
    n6["Also check intervals between<br/>injected live vaccines"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 -->|"Vaccine"| n3
    n1 -->|"Product or same day"| n4
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n6
```

See [postpartum Rh immunoglobulin](../vaccine-after-rhig/) for a separate exception. MMR covers measles, mumps and rubella. MMRV also covers varicella.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
