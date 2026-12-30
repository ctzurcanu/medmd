---
title: "Suspected patent ductus arteriosus in a newborn"
license: za-ndoh
diagram:
  summary: "Recognise complications and decide when to confirm the diagnosis or refer."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Patent ductus arteriosus"}]
  specialties: ["Neonatology", "Cardiology"]
  systems: ["Cardiovascular system"]
  stages: ["Diagnosis", "Follow-up"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/newborn-ductus-review-1"]
    n1: ["za-paediatric-2026/newborn-ductus-review-2"]
    n2: ["za-paediatric-2026/newborn-ductus-review-3"]
    n3: ["za-paediatric-2026/newborn-ductus-review-4"]
    n4: ["za-paediatric-2026/newborn-ductus-review-5"]
    n5: ["za-paediatric-2026/newborn-ductus-review-6"]
    n6: ["za-paediatric-2026/newborn-ductus-review-7"]
    n7: ["za-paediatric-2026/newborn-ductus-review-8"]
    n8: ["za-paediatric-2026/newborn-ductus-review-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Suspected patent ductus arteriosus in a newborn" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Upper left sternal murmur with<br/>possible bounding pulses and an<br/>active precordium"]
    n1{"Heart failure, lung haemorrhage<br/>or ventilator dependence?"}
    n2["Urgent specialist referral and<br/>echocardiographic assessment"]
    n3{"Symptomatic newborn with a<br/>murmur?"}
    n4["Confirm the diagnosis with<br/>echocardiography"]
    n5["Observe and arrange follow-up"]
    n6{"Symptomatic or persistent duct<br/>at term, or persistence after<br/>adequate treatment?"}
    n7["Continue follow-up and review<br/>contributing conditions"]
    n8["Refer to paediatric cardiology"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n6
    n5 --> n6
    n6 -->|"Yes"| n8
    n6 -->|"No"| n7
```

Adapted for free, non-profit use from chapter 19 of the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. Apply the local neonatal protocol and involve the treating neonatal team.
