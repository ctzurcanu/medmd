---
title: "Immunisation and monitoring in preterm infants"
license: ogl-canada
diagram:
  summary: "Use chronological age and plan monitoring after the first immunisation in hospital."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Prematurity"}, {"name": "Immunisation"}]
  specialties: ["Neonatology", "Paediatrics"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Infants", "Newborns"]
  boxes:
    n0: ["cig-3-5/a35vaccinationpret1"]
    n1: ["cig-3-5/a35vaccinationpret2"]
    n2: ["cig-3-5/a35vaccinationpret2"]
    n3: ["cig-3-5/a35vaccinationpret2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Immunisation and monitoring in preterm infants" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Clinically stable preterm baby.<br/>Check chronological age and<br/>vaccine-specific exceptions"]
    n1{"First immunisation while in<br/>hospital?"}
    n2["Monitor heart rate and<br/>breathing continuously for 48<br/>hours"]
    n3["Continue age-based care and<br/>appropriate observation"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
