---
title: "Safety checks before medicine to close a preterm ductus"
license: za-ndoh
diagram:
  summary: "Review duct dependence, bleeding, kidney function and jaundice with the specialist before treatment."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Patent ductus arteriosus"}]
  specialties: ["Neonatology", "Cardiology"]
  systems: ["Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/newborn-ductus-medicine-review-1"]
    n1: ["za-paediatric-2026/newborn-ductus-medicine-review-2"]
    n2: ["za-paediatric-2026/newborn-ductus-medicine-review-3"]
    n3: ["za-paediatric-2026/newborn-ductus-medicine-review-4"]
    n4: ["za-paediatric-2026/newborn-ductus-medicine-review-5"]
    n5: ["za-paediatric-2026/newborn-ductus-medicine-review-6"]
    n6: ["za-paediatric-2026/newborn-ductus-medicine-review-7"]
    n7: ["za-paediatric-2026/newborn-ductus-medicine-review-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Safety checks before medicine to close a preterm ductus" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Specialist considering closure<br/>of a confirmed patent ductus in<br/>a preterm infant under 14 days"]
    n1{"Has duct-dependent heart<br/>disease been excluded?"}
    n2{"Platelets below 50,000 per<br/>cubic mm, bleeding disorder,<br/>kidney impairment or jaundice<br/>near exchange level?"}
    n3{"Avoid ibuprofen. Is liver<br/>failure present?"}
    n4["Review eligibility for<br/>ibuprofen with the neonatal<br/>specialist"]
    n5["Do not proceed with closure.<br/>Seek urgent paediatric<br/>cardiology assessment"]
    n6["Avoid paracetamol as well and<br/>seek specialist alternatives"]
    n7["Discuss paracetamol as an<br/>alternative and reassess duct<br/>patency"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No or unclear"| n5
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 -->|"Yes"| n6
    n3 -->|"No"| n7
```

Adapted for free, non-profit use from chapter 19 of the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. Apply the local neonatal protocol and involve the treating neonatal team.
