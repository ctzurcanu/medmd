---
title: "Follow-up after early termination of pregnancy"
license: za-ndoh
diagram:
  summary: "Plan follow-up after uncomplicated care in the South African primary care setting."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Abortion care"}]
  specialties: ["General practice", "Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Follow-up"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["za-phc-2026/abortion-review-referral-1"]
    n1: ["za-phc-2026/abortion-review-referral-2"]
    n2: ["za-phc-2026/abortion-review-referral-3"]
    n3: ["za-phc-2026/abortion-review-referral-4"]
    n4: ["za-phc-2026/abortion-review-referral-5"]
    n5: ["za-phc-2026/abortion-review-referral-6"]
    n6: ["za-phc-2026/abortion-review-referral-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Follow-up after early termination of pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["At presentation check<br/>gestational dating and signs of<br/>early pregnancy complications"]
    n1{"Dates uncertain, gestation at<br/>least 12 weeks and one day, or<br/>possible complication?"}
    n2["Refer for appropriate<br/>assessment, urgently if ectopic<br/>pregnancy or another emergency<br/>is suspected"]
    n3["After uncomplicated<br/>termination, offer<br/>contraceptive counselling and<br/>review in seven days"]
    n4{"Bleeding persisting at review?"}
    n5["Arrange urgent ultrasound"]
    n6["Review recovery and the chosen<br/>contraceptive plan"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Independent, free, non-profit adaptation of the [South African National Department of Health primary healthcare guidance](https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
