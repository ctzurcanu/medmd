---
title: "When a preterm infant cannot tolerate feeds"
license: za-ndoh
diagram:
  summary: "Identify feeding intolerance and the need for alternative nutritional support."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Prematurity"}, {"name": "Feeding intolerance"}]
  specialties: ["Neonatology"]
  systems: ["Digestive system"]
  stages: ["Treatment"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/preterm-feeding-intolerance-1"]
    n1: ["za-paediatric-2026/preterm-feeding-intolerance-2"]
    n2: ["za-paediatric-2026/preterm-feeding-intolerance-3"]
    n3: ["za-paediatric-2026/preterm-feeding-intolerance-4"]
    n4: ["za-paediatric-2026/preterm-feeding-intolerance-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When a preterm infant cannot tolerate feeds" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Preterm infant receiving<br/>enteral feeds in hospital"]
    n1{"Vomiting, distension,<br/>diarrhoea, bloody stool or<br/>ileus?"}
    n2["Refer promptly for assessment<br/>of intolerance and consider<br/>holding enteral feeds"]
    n3["If feeding is contraindicated<br/>or not tolerated, arrange<br/>parenteral nutrition and<br/>monitor glucose and hydration"]
    n4["Continue appropriate feeding<br/>and monitor tolerance and fluid<br/>balance"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 --> n3
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
