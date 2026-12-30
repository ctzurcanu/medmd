---
title: "Reassessing a newborn receiving IV glucose"
license: za-ndoh
diagram:
  summary: "Recognise persistent hypoglycaemia and avoid rebound during transition to feeding."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Neonatal hypoglycaemia"}]
  specialties: ["Neonatology"]
  systems: ["Endocrine system"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/neonatal-dextrose-review-1"]
    n1: ["za-paediatric-2026/neonatal-dextrose-review-2"]
    n2: ["za-paediatric-2026/neonatal-dextrose-review-3"]
    n3: ["za-paediatric-2026/neonatal-dextrose-review-4"]
    n4: ["za-paediatric-2026/neonatal-dextrose-review-5"]
    n5: ["za-paediatric-2026/neonatal-dextrose-review-6"]
    n6: ["za-paediatric-2026/neonatal-dextrose-review-7"]
    n7: ["za-paediatric-2026/neonatal-dextrose-review-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reassessing a newborn receiving IV glucose" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["During neonatal treatment,<br/>review glucose at least every<br/>two hours until stable and more<br/>often as needed"]
    n1{"Persistent or recurrent low<br/>glucose or failure to respond?"}
    n2["Refer urgently. Review for<br/>metabolic disease, especially<br/>if glucose need exceeds 12<br/>mg/kg/min"]
    n3{"Glucose stable at or above 2.6<br/>mmol/L?"}
    n4["Reduce IV glucose gradually<br/>under monitoring to avoid<br/>rebound"]
    n5{"Are full milk feeds tolerated<br/>by mouth or tube?"}
    n6["Confirm stable glucose before<br/>stopping the infusion"]
    n7["Continue nutritional support<br/>with the neonatal team and<br/>consider parenteral nutrition"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n2
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Adapted for free, non-profit use from chapter 19 of the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. Apply the local neonatal protocol and involve the treating neonatal team.
