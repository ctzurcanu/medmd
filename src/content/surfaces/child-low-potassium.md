---
title: "Assessing low potassium in children"
license: za-ndoh
diagram:
  summary: "Identify critical cardiac or respiratory complications and review the likely mechanism."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hypokalaemia"}]
  specialties: ["Paediatrics", "Endocrinology"]
  systems: ["Endocrine system"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Children"]
  boxes:
    n0: ["za-paediatric-2026/child-low-potassium-1"]
    n1: ["za-paediatric-2026/child-low-potassium-2"]
    n2: ["za-paediatric-2026/child-low-potassium-3"]
    n3: ["za-paediatric-2026/child-low-potassium-4"]
    n4: ["za-paediatric-2026/child-low-potassium-5"]
    n5: ["za-paediatric-2026/child-low-potassium-6"]
    n6: ["za-paediatric-2026/child-low-potassium-7"]
    n7: ["za-paediatric-2026/child-low-potassium-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Assessing low potassium in children" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child with confirmed low<br/>potassium"]
    n1{"Severe respiratory muscle<br/>paralysis or cardiac<br/>arrhythmia?"}
    n2["Urgent monitored replacement<br/>with ECG surveillance. Never<br/>give IV potassium as a bolus"]
    n3["Assess severity and oral<br/>tolerance. In less critical<br/>cases consider gradual oral<br/>replacement"]
    n4["Review poor intake,<br/>gastrointestinal losses, renal<br/>disease and diuretics"]
    n5{"Could a shift into cells<br/>contribute?"}
    n6["Check for beta-2 agonists and<br/>alkalosis"]
    n7["Review ongoing losses and<br/>possible mineralocorticoid<br/>excess"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 --> n4
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Adapted for free, non-profit use from the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. This pathway reflects South African practice.
