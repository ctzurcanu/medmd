---
title: "BCG screening in a high-risk community"
license: ogl-canada
diagram:
  summary: "Check maternal HIV results and infant immune risks before giving live BCG in a Canadian neonatal programme."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Tuberculosis"}]
  specialties: ["Neonatology", "Public health"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Newborns"]
  boxes:
    n0: ["cig-4-2/a42bcgnewborneligi1"]
    n1: ["cig-4-2/a42bcgnewborneligi2"]
    n2: ["cig-4-2/a42bcgnewborneligi2"]
    n3: ["cig-4-2/a42bcgnewborneligi2"]
    n4: ["cig-4-2/a42bcgnewborneligi2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "BCG screening in a high-risk community" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Eligible community programme.<br/>Maternal HIV test confirmed<br/>negative?"}
    n1{"Infant immune concerns or<br/>family history including<br/>unexplained infant deaths?"}
    n2["Obtain specialist assessment<br/>before vaccination"]
    n3["Defer until immune deficiency<br/>has been excluded"]
    n4["If otherwise eligible give<br/>promptly, preferably before 6<br/>weeks or discharge"]
    n0 -->|"Yes"| n1
    n0 -->|"No or unknown"| n2
    n1 -->|"Yes"| n3
    n1 -->|"No"| n4
```

For term infants. Check separate prematurity guidance for babies born before term.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
