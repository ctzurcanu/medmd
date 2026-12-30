---
title: "Rapidly rising bilirubin with immune haemolysis"
license: za-ndoh
diagram:
  summary: "Identify when to discuss immunoglobulin with the neonatal team during intensive phototherapy."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Haemolytic disease of the newborn"}]
  specialties: ["Neonatology"]
  systems: ["Blood", "Digestive system"]
  stages: ["Treatment"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/neonatal-haemolysis-escalation-1"]
    n1: ["za-paediatric-2026/neonatal-haemolysis-escalation-2"]
    n2: ["za-paediatric-2026/neonatal-haemolysis-escalation-3"]
    n3: ["za-paediatric-2026/neonatal-haemolysis-escalation-4"]
    n4: ["za-paediatric-2026/neonatal-haemolysis-escalation-5"]
    n5: ["za-paediatric-2026/neonatal-haemolysis-escalation-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Rapidly rising bilirubin with immune haemolysis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess for Rh or ABO haemolysis<br/>and review the direct<br/>antiglobulin test"]
    n1{"Haemolysis confirmed and direct<br/>test positive?"}
    n2{"Bilirubin rising more than 17<br/>micromol/L per hour during<br/>intensive phototherapy or<br/>nearing exchange level?"}
    n3["Urgently consult a specialist<br/>about IV immunoglobulin and<br/>prepare for exchange if<br/>indicated"]
    n4["Investigate other causes and<br/>treat according to bilirubin<br/>thresholds"]
    n5["Continue close bilirubin<br/>surveillance and assess the<br/>treatment response"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 -->|"Yes"| n3
    n2 -->|"No"| n5
```

Adapted for free, non-profit use from chapter 19 of the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. Apply the local neonatal protocol and involve the treating neonatal team.
