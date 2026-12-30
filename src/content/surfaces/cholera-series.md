---
title: "Interrupted oral cholera vaccination"
license: ogl-canada
diagram:
  summary: "Check gaps during the primary course and consider age-specific boosters for ongoing cholera exposure."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Cholera"}]
  specialties: ["Travel medicine", "Public health"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-4-3/a43choleraseries1"]
    n1: ["cig-4-3/a43choleraseries2"]
    n2: ["cig-4-3/a43choleraseries2"]
    n3: ["cig-4-3/a43choleraseries2"]
    n4: ["cig-4-3/a43choleraseries2"]
    n5: ["cig-4-3/a43choleraseries2"]
    n6: ["cig-4-3/a43choleraseries2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Interrupted oral cholera vaccination" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Inactivated oral cholera<br/>vaccine for an eligible<br/>traveller aged 2 or older"]
    n1{"Status of primary series?"}
    n2["Repeat the series if the gap<br/>exceeds 6 weeks"]
    n3{"Reassess ongoing exposure. Is a<br/>booster indicated?"}
    n4["Age 2 to under 6 years.<br/>Consider a booster every 6<br/>months"]
    n5["From age 6 consider 2-year<br/>boosters. Review for a new<br/>course if over 5 years elapsed"]
    n6["No booster for ongoing risk<br/>needed"]
    n0 --> n1
    n1 -->|"Interrupted"| n2
    n1 -->|"Complete"| n3
    n3 -->|"Yes, under 6"| n4
    n3 -->|"Yes, 6 or older"| n5
    n3 -->|"No"| n6
```

Applies to the inactivated oral product for cholera prevention. Other products and indications use different schedules.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
