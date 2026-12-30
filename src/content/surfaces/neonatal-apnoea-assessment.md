---
title: "Investigating a breathing pause in a newborn"
license: za-ndoh
diagram:
  summary: "Consider serious new disease, clinical deterioration and airway obstruction before attributing apnoea to prematurity."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Neonatal apnoea"}]
  specialties: ["Neonatology"]
  systems: ["Respiratory system"]
  stages: ["Diagnosis"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/neonatal-apnoea-assessment-1"]
    n1: ["za-paediatric-2026/neonatal-apnoea-assessment-2"]
    n2: ["za-paediatric-2026/neonatal-apnoea-assessment-3"]
    n3: ["za-paediatric-2026/neonatal-apnoea-assessment-4"]
    n4: ["za-paediatric-2026/neonatal-apnoea-assessment-5"]
    n5: ["za-paediatric-2026/neonatal-apnoea-assessment-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Investigating a breathing pause in a newborn" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Support breathing immediately<br/>and monitor the newborn"]
    n1{"Pause over 20 seconds or a<br/>shorter pause with cyanosis,<br/>pallor or bradycardia?"}
    n2["Treat as neonatal apnoea and<br/>assess for deterioration or<br/>previously unrecognised disease"]
    n3["Check for obstruction from<br/>secretions, nasal blockage or<br/>neck position"]
    n4["Evaluate central or mixed<br/>causes including infection,<br/>metabolic disturbance, hypoxia<br/>and medicines"]
    n5["Review recurrent or concerning<br/>events clinically and continue<br/>monitoring"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 --> n3
    n3 --> n4
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
