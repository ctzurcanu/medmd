---
title: "Early pregnancy bleeding at first contact"
license: za-ndoh
diagram:
  summary: "Identify reasons for urgent referral before managing a possible threatened miscarriage."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Bleeding in early pregnancy"}]
  specialties: ["General practice", "Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["za-phc-2026/early-bleeding-primary-referral-1"]
    n1: ["za-phc-2026/early-bleeding-primary-referral-2"]
    n2: ["za-phc-2026/early-bleeding-primary-referral-3"]
    n3: ["za-phc-2026/early-bleeding-primary-referral-4"]
    n4: ["za-phc-2026/early-bleeding-primary-referral-5"]
    n5: ["za-phc-2026/early-bleeding-primary-referral-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Early pregnancy bleeding at first contact" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Bleeding before 22 weeks.<br/>Assess vital signs, pain and<br/>pregnancy location and treat<br/>any shock"]
    n1{"Suspected ectopic pregnancy or<br/>septic miscarriage?"}
    n2["Arrange urgent hospital<br/>assessment and immediate<br/>treatment for suspected sepsis<br/>where applicable"]
    n3{"Previous miscarriage or known<br/>cervical insufficiency?"}
    n4["Refer urgently under the South<br/>African pathway"]
    n5["Confirm the diagnosis. For a<br/>threatened miscarriage advise<br/>return for persistent or<br/>worsening bleeding or abdominal<br/>pain"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent, free, non-profit adaptation of the [South African National Department of Health primary healthcare guidance](https://www.health.gov.za/wp-content/uploads/2026/12/Primary-Healthcare-Standard-Treatment-Guidelines-and-Essential-Medicines-List-2025-2029-Review-Cycle-Updated-21-December-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
