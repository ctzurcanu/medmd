---
title: "Referral timing for anaemia in pregnancy"
license: za-ndoh
diagram:
  summary: "Use haemoglobin, symptoms, gestation and response to treatment in South African primary care."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Anaemia in pregnancy"}]
  specialties: ["General practice", "Obstetrics"]
  systems: ["Blood"]
  stages: ["Follow-up"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["za-phc-2026/pregnancy-anaemia-referral-1"]
    n1: ["za-phc-2026/pregnancy-anaemia-referral-2"]
    n2: ["za-phc-2026/pregnancy-anaemia-referral-3"]
    n3: ["za-phc-2026/pregnancy-anaemia-referral-4"]
    n4: ["za-phc-2026/pregnancy-anaemia-referral-5"]
    n5: ["za-phc-2026/pregnancy-anaemia-referral-6"]
    n6: ["za-phc-2026/pregnancy-anaemia-referral-7"]
    n7: ["za-phc-2026/pregnancy-anaemia-referral-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Referral timing for anaemia in pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Pregnant patient with<br/>haemoglobin below 10 g/dL"]
    n1{"Below 6 g/dL, or 6 to 7.9 with<br/>dizziness, rapid pulse or<br/>breathlessness at rest?"}
    n2["Arrange same-day referral"]
    n3{"At least 36 weeks pregnant?"}
    n4["Transfer antenatal care and<br/>delivery planning to hospital<br/>within a week"]
    n5{"Asymptomatic at 6 to 7.9, or 8<br/>to 9.9 without improvement<br/>after one month of therapy?"}
    n6["Refer within one week,<br/>preferably to a high-risk<br/>clinic"]
    n7["Monitor response to treatment<br/>and review any deterioration"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Independent, free, non-profit adaptation of the [South African National Department of Health primary healthcare guidance](https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
