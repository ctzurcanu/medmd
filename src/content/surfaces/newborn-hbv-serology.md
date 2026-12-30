---
title: "Serology after perinatal hepatitis B exposure in South Africa"
license: za-ndoh
diagram:
  summary: "Check the response to birth prophylaxis and subsequent vaccination at nine months."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Perinatal hepatitis B"}]
  specialties: ["General practice", "Paediatrics", "Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Follow-up"]
  patients: ["Infants"]
  boxes:
    n0: ["za-phc-2026/newborn-hbv-serology-1"]
    n1: ["za-phc-2026/newborn-hbv-serology-2"]
    n2: ["za-phc-2026/newborn-hbv-serology-3"]
    n3: ["za-phc-2026/newborn-hbv-serology-4"]
    n4: ["za-phc-2026/newborn-hbv-serology-5"]
    n5: ["za-phc-2026/newborn-hbv-serology-6"]
    n6: ["za-phc-2026/newborn-hbv-serology-7"]
    n7: ["za-phc-2026/newborn-hbv-serology-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Serology after perinatal hepatitis B exposure in South Africa" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Infant exposed to maternal<br/>hepatitis B after birth<br/>prophylaxis and routine<br/>vaccination"]
    n1["At nine months test surface<br/>antigen and surface antibody.<br/>Refer if testing is unavailable"]
    n2{"Surface antigen positive?"}
    n3["Refer for hepatitis B infection<br/>care"]
    n4{"Surface antibody positive?"}
    n5["Reassure the family about<br/>immunity"]
    n6["Repeat vaccination now and in<br/>one month. Recheck surface<br/>antibody one month after the<br/>second dose"]
    n7["Refer if surface antibody<br/>remains negative"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
    n6 --> n7
```

Independent, free, non-profit adaptation of the [South African National Department of Health primary healthcare guidance](https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
