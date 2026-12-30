---
title: "Possible cardiac disease in a centrally cyanosed newborn"
license: za-ndoh
diagram:
  summary: "Recognise a possible duct-dependent lesion even when a murmur is absent."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Cyanotic congenital heart disease"}]
  specialties: ["Neonatology", "Cardiology"]
  systems: ["Cardiovascular system"]
  stages: ["Diagnosis"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/newborn-central-cyanosis-1"]
    n1: ["za-paediatric-2026/newborn-central-cyanosis-2"]
    n2: ["za-paediatric-2026/newborn-central-cyanosis-3"]
    n3: ["za-paediatric-2026/newborn-central-cyanosis-4"]
    n4: ["za-paediatric-2026/newborn-central-cyanosis-5"]
    n5: ["za-paediatric-2026/newborn-central-cyanosis-6"]
    n6: ["za-paediatric-2026/newborn-central-cyanosis-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Possible cardiac disease in a centrally cyanosed newborn" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Stabilise central cyanosis and<br/>monitor breathing, perfusion,<br/>gases and glucose"]
    n1["Check respiratory, neurological<br/>and haemoglobin-related causes"]
    n2{"Central cyanosis without marked<br/>respiratory distress or<br/>hypotension?"}
    n3["Strongly suspect a cyanotic<br/>heart lesion even without a<br/>murmur"]
    n4["Continue cardiac assessment<br/>alongside evaluation of other<br/>causes"]
    n5["Arrange urgent referral for<br/>suspected cyanotic heart<br/>disease"]
    n6["If duct dependence is<br/>suspected, consult a specialist<br/>immediately about prostaglandin<br/>support before transfer"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n5
    n4 --> n5
    n5 --> n6
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
