---
title: "Bleeding from 22 weeks of pregnancy"
license: za-ndoh
diagram:
  summary: "Coordinate urgent transfer while checking for shock and protecting against examination-related bleeding."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Antepartum haemorrhage"}]
  specialties: ["General practice", "Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Treatment"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["za-phc-2026/antepartum-bleeding-transfer-1"]
    n1: ["za-phc-2026/antepartum-bleeding-transfer-2"]
    n2: ["za-phc-2026/antepartum-bleeding-transfer-3"]
    n3: ["za-phc-2026/antepartum-bleeding-transfer-4"]
    n4: ["za-phc-2026/antepartum-bleeding-transfer-5"]
    n5: ["za-phc-2026/antepartum-bleeding-transfer-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Bleeding from 22 weeks of pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Vaginal bleeding at or after 22<br/>weeks"]
    n1["Arrange urgent hospital<br/>transfer and monitor pulse,<br/>pressure, temperature and<br/>haemoglobin"]
    n2{"Signs of shock?"}
    n3["Begin resuscitation immediately<br/>alongside transfer arrangements"]
    n4["Consider placental abruption,<br/>placenta praevia and uterine<br/>rupture"]
    n5["Avoid digital vaginal<br/>examination unless ultrasound<br/>has excluded placenta praevia"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 --> n5
```

Independent, free, non-profit adaptation of the [South African National Department of Health primary healthcare guidance](https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
