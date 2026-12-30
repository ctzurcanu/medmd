---
title: "Anticoagulation review for a child with venous thrombosis"
license: za-ndoh
diagram:
  summary: "Distinguish provoked and recurrent thrombosis under the South African paediatric ICU protocol."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Venous thromboembolism"}]
  specialties: ["Paediatrics", "Haematology"]
  systems: ["Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["za-paediatric-2026/picu-thrombosis-duration-1"]
    n1: ["za-paediatric-2026/picu-thrombosis-duration-2"]
    n2: ["za-paediatric-2026/picu-thrombosis-duration-3"]
    n3: ["za-paediatric-2026/picu-thrombosis-duration-4"]
    n4: ["za-paediatric-2026/picu-thrombosis-duration-5"]
    n5: ["za-paediatric-2026/picu-thrombosis-duration-6"]
    n6: ["za-paediatric-2026/picu-thrombosis-duration-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Anticoagulation review for a child with venous thrombosis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child in intensive care with<br/>confirmed venous<br/>thromboembolism"]
    n1["Review renal function and<br/>bleeding risk and select<br/>initial heparin therapy with<br/>the specialist team"]
    n2["After the initial phase plan<br/>maintenance anticoagulation and<br/>reassess the cause"]
    n3{"Is the event recurrent or<br/>idiopathic?"}
    n4["Review the six-month course<br/>described for this group"]
    n5["For a catheter-related or other<br/>secondary event review the<br/>three-month course"]
    n6["Continue clinical review and<br/>monitoring appropriate to the<br/>anticoagulant"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n6
    n5 --> n6
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
