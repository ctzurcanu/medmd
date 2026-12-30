---
title: "Which newborns need glucose monitoring?"
license: za-ndoh
diagram:
  summary: "Use risk factors to choose a monitoring schedule under the South African hospital guideline."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Neonatal hypoglycaemia"}]
  specialties: ["Neonatology"]
  systems: ["Endocrine system"]
  stages: ["Screening"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/neonatal-glucose-monitoring-1"]
    n1: ["za-paediatric-2026/neonatal-glucose-monitoring-2"]
    n2: ["za-paediatric-2026/neonatal-glucose-monitoring-3"]
    n3: ["za-paediatric-2026/neonatal-glucose-monitoring-4"]
    n4: ["za-paediatric-2026/neonatal-glucose-monitoring-5"]
    n5: ["za-paediatric-2026/neonatal-glucose-monitoring-6"]
    n6: ["za-paediatric-2026/neonatal-glucose-monitoring-7"]
    n7: ["za-paediatric-2026/neonatal-glucose-monitoring-8"]
    n8: ["za-paediatric-2026/neonatal-glucose-monitoring-9"]
    n9: ["za-paediatric-2026/neonatal-glucose-monitoring-10"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Which newborns need glucose monitoring?" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess for poor feeding,<br/>lethargy, jitteriness, apnoea<br/>or seizures"]
    n1{"Symptoms suggesting low<br/>glucose?"}
    n2["Check glucose and arrange<br/>immediate neonatal assessment<br/>and treatment as needed"]
    n3{"Large for gestational age or<br/>born to a mother with diabetes?"}
    n4["Check at birth, 30 minutes, one<br/>hour, two hours and before each<br/>feed"]
    n5{"Other risks such as<br/>prematurity, small size,<br/>hypothermia, asphyxia or<br/>illness?"}
    n6{"Whole blood glucose below 2.6<br/>mmol/L?"}
    n7["Monitor at least every two<br/>hours while at risk"]
    n8["Continue routine newborn<br/>assessment"]
    n9["Continue the risk-based<br/>schedule and reassess if<br/>symptoms appear"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n6
    n5 -->|"Yes"| n7
    n5 -->|"No"| n8
    n6 -->|"Yes"| n2
    n6 -->|"No"| n9
    n7 --> n6
```

Adapted for free, non-profit use from chapter 19 of the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. Apply the local neonatal protocol and involve the treating neonatal team.
