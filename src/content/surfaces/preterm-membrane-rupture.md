---
title: "Suspected preterm prelabour rupture of membranes"
license: za-ndoh
diagram:
  summary: "Confirm suspected membrane rupture and assess the urgency of obstetric referral before 37 weeks."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Preterm prelabour rupture of membranes"}]
  specialties: ["General practice", "Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Treatment"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["za-phc-2026/preterm-membrane-rupture-1"]
    n1: ["za-phc-2026/preterm-membrane-rupture-2"]
    n2: ["za-phc-2026/preterm-membrane-rupture-3"]
    n3: ["za-phc-2026/preterm-membrane-rupture-4"]
    n4: ["za-phc-2026/preterm-membrane-rupture-5"]
    n5: ["za-phc-2026/preterm-membrane-rupture-6"]
    n6: ["za-phc-2026/preterm-membrane-rupture-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Suspected preterm prelabour rupture of membranes" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Fluid leakage before labour and<br/>before 37 weeks"]
    n1["Avoid digital vaginal<br/>examination. Look for amniotic<br/>fluid on sterile speculum<br/>examination"]
    n2["If uncertain, assess pH as an<br/>adjunct and seek obstetric<br/>confirmation"]
    n3["For confirmed rupture, refer in<br/>every case and initiate<br/>appropriate antibiotics under<br/>the local protocol"]
    n4{"Below 34 weeks or severe<br/>penicillin allergy?"}
    n5["Arrange urgent transfer"]
    n6["At 26 to 34 weeks promptly<br/>assess eligibility for<br/>antenatal corticosteroids with<br/>the obstetric team"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
    n5 --> n6
```

Independent, free, non-profit adaptation of the [South African National Department of Health primary healthcare guidance](https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
