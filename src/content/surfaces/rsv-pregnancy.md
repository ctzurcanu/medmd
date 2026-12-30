---
title: "Maternal RSV vaccination or infant antibody"
license: ogl-canada
diagram:
  summary: "Plan seasonal infant protection and distinguish the Canadian recommendation from the authorised gestational window."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Respiratory syncytial virus infection"}]
  specialties: ["Obstetrics", "Public health"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["cig-4-rsv/a4rsvrsvpregnancy1"]
    n1: ["cig-4-rsv/a4rsvrsvpregnancy2"]
    n2: ["cig-4-rsv/a4rsvrsvpregnancy2"]
    n3: ["cig-4-rsv/a4rsvrsvpregnancy2"]
    n4: ["cig-4-rsv/a4rsvrsvpregnancy2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Maternal RSV vaccination or infant antibody" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Local maternal programme and<br/>birth expected in RSV season?"}
    n1{"RSVpreF received in a previous<br/>pregnancy?"}
    n2["Review infant protection with<br/>the local programme"]
    n3["Plan infant antibody after<br/>birth. Repeat maternal dosing<br/>lacks a recommendation"]
    n4["Discuss one dose at 28–36<br/>weeks. Weeks 28–31 are outside<br/>the authorised window"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 -->|"Yes"| n3
    n1 -->|"No"| n4
```

Review [first-season eligibility](../rsv-infant-protection/) at birth, especially after preterm delivery.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
