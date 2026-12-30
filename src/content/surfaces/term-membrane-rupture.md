---
title: "Ruptured membranes before labour at term"
license: za-ndoh
diagram:
  summary: "Use liquor appearance, infection signs and time to contractions in the South African term pathway."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Prelabour rupture of membranes"}]
  specialties: ["General practice", "Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Treatment"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["za-phc-2026/term-membrane-rupture-1"]
    n1: ["za-phc-2026/term-membrane-rupture-2"]
    n2: ["za-phc-2026/term-membrane-rupture-3"]
    n3: ["za-phc-2026/term-membrane-rupture-4"]
    n4: ["za-phc-2026/term-membrane-rupture-5"]
    n5: ["za-phc-2026/term-membrane-rupture-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Ruptured membranes before labour at term" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Confirm prelabour rupture of<br/>membranes at term by sterile<br/>speculum examination"]
    n1{"Suspected intrauterine<br/>infection, meconium staining or<br/>rupture for more than 12 hours?"}
    n2["Refer urgently and begin<br/>antibiotics for suspected<br/>infection or prolonged rupture"]
    n3{"Have contractions started?"}
    n4["Continue monitored labour care<br/>if otherwise appropriate"]
    n5["Monitor for contractions and<br/>warning signs. If still without<br/>contractions by 12 hours, start<br/>antibiotics and transfer for<br/>induction"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent, free, non-profit adaptation of the [South African National Department of Health primary healthcare guidance](https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
