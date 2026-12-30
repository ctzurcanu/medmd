---
title: "Postpartum anti-D assessment after an Rh-negative pregnancy"
license: za-ndoh
diagram:
  summary: "Use maternal antibody status and the newborn blood group to determine prophylaxis after birth."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "RhD alloimmunisation"}]
  specialties: ["General practice", "Obstetrics"]
  systems: ["Blood"]
  stages: ["Prevention"]
  patients: ["Postpartum women"]
  boxes:
    n0: ["za-phc-2026/postnatal-rhesus-review-1"]
    n1: ["za-phc-2026/postnatal-rhesus-review-2"]
    n2: ["za-phc-2026/postnatal-rhesus-review-3"]
    n3: ["za-phc-2026/postnatal-rhesus-review-4"]
    n4: ["za-phc-2026/postnatal-rhesus-review-5"]
    n5: ["za-phc-2026/postnatal-rhesus-review-6"]
    n6: ["za-phc-2026/postnatal-rhesus-review-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Postpartum anti-D assessment after an Rh-negative pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Rh-negative mother after birth"]
    n1{"Already sensitised to RhD?"}
    n2["Anti-D prophylaxis is not<br/>indicated for established<br/>sensitisation"]
    n3["Check the newborn RhD group"]
    n4{"Newborn confirmed RhD negative?"}
    n5["No postpartum anti-D required"]
    n6["If positive or unknown, give<br/>anti-D preferably within 72<br/>hours. The local protocol<br/>permits administration up to<br/>seven days"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Independent, free, non-profit adaptation of the [South African National Department of Health primary healthcare guidance](https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
