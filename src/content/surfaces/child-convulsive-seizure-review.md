---
title: "Assessing a convulsive seizure in a child under 13"
license: za-ndoh
diagram:
  summary: "Determine the duration and look for treatable triggers alongside urgent seizure care."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Convulsive seizure"}]
  specialties: ["Paediatrics", "Emergency medicine"]
  systems: ["Nervous system"]
  stages: ["Diagnosis"]
  patients: ["Infants", "Children"]
  boxes:
    n0: ["za-paediatric-2026/child-convulsive-seizure-review-1"]
    n1: ["za-paediatric-2026/child-convulsive-seizure-review-2"]
    n2: ["za-paediatric-2026/child-convulsive-seizure-review-3"]
    n3: ["za-paediatric-2026/child-convulsive-seizure-review-4"]
    n4: ["za-paediatric-2026/child-convulsive-seizure-review-5"]
    n5: ["za-paediatric-2026/child-convulsive-seizure-review-6"]
    n6: ["za-paediatric-2026/child-convulsive-seizure-review-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Assessing a convulsive seizure in a child under 13" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child under 13 with a<br/>convulsion. Protect the airway,<br/>support breathing and establish<br/>the start time from witnesses"]
    n1{"Convulsion continuing for five<br/>minutes or longer?"}
    n2["Start emergency treatment for<br/>convulsive status epilepticus<br/>without delay"]
    n3["Check glucose, temperature,<br/>hydration, injury, possible<br/>poisoning and focal signs"]
    n4{"Fever with seizure?"}
    n5["Exclude meningitis even if<br/>classic neck signs are absent<br/>in a young child"]
    n6["Review metabolic and structural<br/>causes and other precipitants"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
