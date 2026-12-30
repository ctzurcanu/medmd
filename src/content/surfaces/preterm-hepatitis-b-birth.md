---
title: "Hepatitis B protection at preterm birth"
license: ogl-canada
diagram:
  summary: "Use the maternal surface antigen result and infant birth weight to select the birth plan."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Prematurity"}, {"name": "Hepatitis B"}]
  specialties: ["Neonatology", "Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Newborns"]
  boxes:
    n0: ["cig-3-5/neg", "cig-3-5/pos", "cig-3-5/unknown", "cig-hb/exposure"]
    n1: ["cig-3-5/pos", "cig-hb/exposure"]
    n2: ["cig-3-5/unknown", "cig-hb/exposure"]
    n3: ["cig-3-5/neg"]
    n4: ["cig-3-5/pos"]
    n5: ["cig-3-5/neg"]
    n6: ["cig-3-5/neg"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Hepatitis B protection at preterm birth" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Maternal hepatitis B surface<br/>antigen at preterm delivery?"}
    n1["Monovalent vaccine and<br/>hepatitis B immunoglobulin<br/>within 12 hours at any weight"]
    n2["Vaccinate at birth. Urgently<br/>check results and assess<br/>immunoglobulin need"]
    n3{"Routine birth programme and<br/>under 2,000 g?"}
    n4["Birth, 1 and 6 months. Add<br/>2-month dose if under 2,000 g<br/>at birth. Final dose from 24<br/>weeks. Check response"]
    n5["Wait until 2,000 g or earlier<br/>discharge"]
    n6["Follow the local routine<br/>schedule"]
    n0 -->|"Positive"| n1
    n0 -->|"Unknown"| n2
    n0 -->|"Negative"| n3
    n1 --> n4
    n3 -->|"Yes"| n5
    n3 -->|"No"| n6
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
