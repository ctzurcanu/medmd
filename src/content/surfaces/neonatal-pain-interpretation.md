---
title: "Interpreting a Neonatal Infant Pain Scale score"
license: za-ndoh
diagram:
  summary: "Use the South African neonatal score bands to guide pain review without reproducing the scoring instrument."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Neonatal pain"}]
  specialties: ["Neonatology"]
  systems: ["Nervous system"]
  stages: ["Diagnosis"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/neonatal-pain-interpretation-1"]
    n1: ["za-paediatric-2026/neonatal-pain-interpretation-2"]
    n2: ["za-paediatric-2026/neonatal-pain-interpretation-3"]
    n3: ["za-paediatric-2026/neonatal-pain-interpretation-4"]
    n4: ["za-paediatric-2026/neonatal-pain-interpretation-5"]
    n5: ["za-paediatric-2026/neonatal-pain-interpretation-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Interpreting a Neonatal Infant Pain Scale score" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Newborn assessed with the<br/>Neonatal Infant Pain Scale"]
    n1{"What is the total score?"}
    n2["No pain indicated by this<br/>score. Anticipate procedural<br/>discomfort"]
    n3["Review and manage moderate pain"]
    n4["Address severe pain promptly"]
    n5["Consider the underlying<br/>condition and upcoming<br/>procedures and include non-drug<br/>comfort measures"]
    n0 --> n1
    n1 -->|"Zero to two"| n2
    n1 -->|"Three or four"| n3
    n1 -->|"Above four"| n4
    n2 --> n5
    n3 --> n5
    n4 --> n5
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
