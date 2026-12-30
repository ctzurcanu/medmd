---
title: "Recognising abnormal jaundice in a newborn"
license: za-ndoh
diagram:
  summary: "Use onset, illness, stool colour and bilirubin fractions to identify concerning features."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Neonatal jaundice"}]
  specialties: ["Neonatology"]
  systems: ["Blood", "Digestive system"]
  stages: ["Diagnosis"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/neonatal-jaundice-assessment-1"]
    n1: ["za-paediatric-2026/neonatal-jaundice-assessment-2"]
    n2: ["za-paediatric-2026/neonatal-jaundice-assessment-3"]
    n3: ["za-paediatric-2026/neonatal-jaundice-assessment-4"]
    n4: ["za-paediatric-2026/neonatal-jaundice-assessment-5"]
    n5: ["za-paediatric-2026/neonatal-jaundice-assessment-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Recognising abnormal jaundice in a newborn" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Newborn with jaundice"]
    n1{"Onset in the first 24 hours,<br/>signs of illness, anaemia or<br/>pale stools?"}
    n2["Urgently evaluate for a<br/>pathological cause and assess<br/>treatment needs"]
    n3["Measure total bilirubin and<br/>review fractions and rate of<br/>rise"]
    n4{"Raised conjugated bilirubin,<br/>rapid rise or prolonged<br/>jaundice?"}
    n5["Relate the level to age in<br/>hours and gestation or weight<br/>before deciding on treatment"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 -->|"Yes"| n2
    n4 -->|"No"| n5
```

Adapted for free, non-profit use from chapter 19 of the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. Apply the local neonatal protocol and involve the treating neonatal team.
