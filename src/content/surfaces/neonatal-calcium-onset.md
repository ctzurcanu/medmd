---
title: "Early and late hypocalcaemia in newborns"
license: za-ndoh
diagram:
  summary: "Use time of onset to direct the search for causes once immediate care is underway."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Neonatal hypocalcaemia"}]
  specialties: ["Neonatology"]
  systems: ["Endocrine system"]
  stages: ["Diagnosis"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/neonatal-calcium-onset-1"]
    n1: ["za-paediatric-2026/neonatal-calcium-onset-2"]
    n2: ["za-paediatric-2026/neonatal-calcium-onset-3"]
    n3: ["za-paediatric-2026/neonatal-calcium-onset-4"]
    n4: ["za-paediatric-2026/neonatal-calcium-onset-5"]
    n5: ["za-paediatric-2026/neonatal-calcium-onset-6"]
    n6: ["za-paediatric-2026/neonatal-calcium-onset-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Early and late hypocalcaemia in newborns" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Newborn with confirmed low<br/>calcium"]
    n1{"Apnoea, seizures, jitteriness<br/>or prolonged corrected QT?"}
    n2["Start urgent monitored neonatal<br/>management"]
    n3{"When did hypocalcaemia begin?"}
    n4["Review prematurity, respiratory<br/>distress, hypoxia, maternal<br/>diabetes and sepsis"]
    n5["Review magnesium, phosphate<br/>intake, kidney function,<br/>vitamin D and parathyroid<br/>disorders"]
    n6["Refer persistent or recurrent<br/>unexplained hypocalcaemia"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 -->|"Within 72 hours"| n4
    n3 -->|"After 72 hours"| n5
    n4 --> n6
    n5 --> n6
```

Adapted for free, non-profit use from chapter 19 of the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. Apply the local neonatal protocol and involve the treating neonatal team.
