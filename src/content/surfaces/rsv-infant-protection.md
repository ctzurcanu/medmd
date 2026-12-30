---
title: "RSV protection in the first season"
license: ogl-canada
diagram:
  summary: "Assess confirmed RSV infection, special risk and maternal vaccination before infant antibody prophylaxis."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Respiratory syncytial virus infection"}]
  specialties: ["Paediatrics", "Public health"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Infants"]
  boxes:
    n0: ["cig-4-rsv/a4rsvrsvinfantprotec1"]
    n1: ["cig-4-rsv/a4rsvrsvinfantprotec2"]
    n2: ["cig-4-rsv/a4rsvrsvinfantprotec2"]
    n3: ["cig-4-rsv/a4rsvrsvinfantprotec2"]
    n4: ["cig-4-rsv/a4rsvrsvinfantprotec2"]
    n5: ["cig-4-rsv/a4rsvrsvinfantprotec2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "RSV protection in the first season" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"First RSV season. Confirmed RSV<br/>this season?"}
    n1["Generally no antibody<br/>prophylaxis. Seek specialist<br/>review for severe immune<br/>compromise"]
    n2{"Prematurity or other high-risk<br/>criteria?"}
    n3["Offer infant monoclonal<br/>antibody through the local<br/>programme"]
    n4{"Under 8 months and maternal<br/>RSVpreF absent or given less<br/>than 2 weeks before birth?"}
    n5["No routine additional antibody<br/>under this pathway"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n4 -->|"Yes"| n3
    n4 -->|"No"| n5
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
