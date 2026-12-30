---
title: "Deciding whether a newborn needs resuscitation"
license: za-ndoh
diagram:
  summary: "Check the immediate transition at delivery and identify babies needing the neonatal resuscitation pathway."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Newborn resuscitation"}]
  specialties: ["Neonatology"]
  systems: ["Respiratory system", "Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/newborn-transition-check-1"]
    n1: ["za-paediatric-2026/newborn-transition-check-2"]
    n2: ["za-paediatric-2026/newborn-transition-check-3"]
    n3: ["za-paediatric-2026/newborn-transition-check-4"]
    n4: ["za-paediatric-2026/newborn-transition-check-5"]
    n5: ["za-paediatric-2026/newborn-transition-check-6"]
    n6: ["za-paediatric-2026/newborn-transition-check-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Deciding whether a newborn needs resuscitation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Prepare the neonatal team and<br/>check emergency equipment<br/>before delivery"]
    n1{"Good tone, effective breathing<br/>rather than gasping, and heart<br/>rate above 100 per minute?"}
    n2["Continue routine newborn care<br/>and observation"]
    n3["Start the neonatal<br/>resuscitation protocol<br/>immediately and reassess every<br/>30 seconds"]
    n4{"Improving with effective<br/>support?"}
    n5["Arrange monitored<br/>post-resuscitation care,<br/>preferably in neonatal high or<br/>intensive care"]
    n6["Check that each intervention is<br/>effective and escalate<br/>according to the neonatal<br/>algorithm"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
