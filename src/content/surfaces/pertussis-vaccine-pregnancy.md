---
title: "Pertussis vaccination during pregnancy"
license: ogl-canada
diagram:
  summary: "Choose when to offer Tdap during each pregnancy, including earlier or late presentation."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pertussis"}]
  specialties: ["Obstetrics", "Public health"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["cig-4-15/a415pertussisvaccin1"]
    n1: ["cig-4-15/a415pertussisvaccin2"]
    n2: ["cig-4-15/a415pertussisvaccin2"]
    n3: ["cig-4-15/a415pertussisvaccin2"]
    n4: ["cig-4-15/a415pertussisvaccin2"]
    n5: ["cig-4-15/a415pertussisvaccin2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Pertussis vaccination during pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Tdap already given this<br/>pregnancy?"}
    n1["No repeat in this pregnancy<br/>under the routine schedule"]
    n2{"Gestational age?"}
    n3["Plan for 27–32 weeks. Consider<br/>weeks 13–26 for travel or<br/>preterm birth risk"]
    n4["Offer Tdap now"]
    n5["Consider Tdap up to delivery<br/>for possible partial protection"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Before 27 weeks"| n3
    n2 -->|"27–32 weeks"| n4
    n2 -->|"After 32 weeks"| n5
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
