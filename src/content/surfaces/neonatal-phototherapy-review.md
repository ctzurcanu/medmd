---
title: "Starting and stopping newborn phototherapy"
license: za-ndoh
diagram:
  summary: "Use the South African treatment chart and check for rebound after stopping."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Neonatal jaundice"}]
  specialties: ["Neonatology"]
  systems: ["Blood", "Digestive system"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/neonatal-phototherapy-review-1"]
    n1: ["za-paediatric-2026/neonatal-phototherapy-review-2"]
    n2: ["za-paediatric-2026/neonatal-phototherapy-review-3"]
    n3: ["za-paediatric-2026/neonatal-phototherapy-review-4"]
    n4: ["za-paediatric-2026/neonatal-phototherapy-review-5"]
    n5: ["za-paediatric-2026/neonatal-phototherapy-review-6"]
    n6: ["za-paediatric-2026/neonatal-phototherapy-review-7"]
    n7: ["za-paediatric-2026/neonatal-phototherapy-review-8"]
    n8: ["za-paediatric-2026/neonatal-phototherapy-review-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Starting and stopping newborn phototherapy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Unconjugated jaundice. Plot<br/>total serum bilirubin by hours<br/>of life and gestation or weight<br/>on the local chart"]
    n1{"At the exchange transfusion<br/>threshold?"}
    n2["Escalate immediately to the<br/>neonatal exchange transfusion<br/>team"]
    n3{"At the phototherapy threshold<br/>or already receiving treatment?"}
    n4["Provide phototherapy with eye<br/>protection. Follow serum levels<br/>because skin colour is<br/>unreliable"]
    n5{"More than 50 micromol/L below<br/>the starting threshold and<br/>cause adequately addressed?"}
    n6["Stop treatment under this<br/>protocol and check for rebound<br/>about every six hours"]
    n7["Reassess according to the<br/>age-specific chart and clinical<br/>risk"]
    n8["Continue specialist monitoring.<br/>Refer urgently if levels fail<br/>to improve or approach exchange<br/>levels"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n7
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n8
```

Adapted for free, non-profit use from chapter 19 of the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. Apply the local neonatal protocol and involve the treating neonatal team.
