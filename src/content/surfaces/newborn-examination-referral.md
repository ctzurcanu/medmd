---
title: "Neonatal referral after the first newborn examination"
license: za-ndoh
diagram:
  summary: "Recognise findings that require immediate management and neonatal referral after delivery."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Newborn examination"}]
  specialties: ["General practice", "Neonatology"]
  systems: ["Whole body"]
  stages: ["Screening"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-phc-2026/newborn-examination-referral-1"]
    n1: ["za-phc-2026/newborn-examination-referral-2"]
    n2: ["za-phc-2026/newborn-examination-referral-3"]
    n3: ["za-phc-2026/newborn-examination-referral-4"]
    n4: ["za-phc-2026/newborn-examination-referral-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Neonatal referral after the first newborn examination" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["After checking breathing and<br/>responding to any resuscitation<br/>need, examine the newborn from<br/>head to toe"]
    n1{"Grunting, chest indrawing,<br/>rapid breathing, central<br/>cyanosis, reduced movement or<br/>abnormal tone?"}
    n2["Provide immediate care and<br/>refer to the neonatal unit"]
    n3{"Major congenital abnormality,<br/>head circumference over 39 cm<br/>or birth weight below 2 kg?"}
    n4["Review other risk factors<br/>including weight below 2.5 kg,<br/>maternal diabetes and infection<br/>exposure before routine care"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n2
    n3 -->|"No"| n4
```

Independent, free, non-profit adaptation of the [South African National Department of Health primary healthcare guidance](https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
