---
title: "Pale stools and conjugated jaundice in a newborn"
license: za-ndoh
diagram:
  summary: "Recognise possible biliary obstruction and the need for time-sensitive assessment."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Neonatal cholestasis"}, {"name": "Biliary atresia"}]
  specialties: ["Neonatology"]
  systems: ["Blood", "Digestive system"]
  stages: ["Diagnosis"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/neonatal-cholestasis-1"]
    n1: ["za-paediatric-2026/neonatal-cholestasis-2"]
    n2: ["za-paediatric-2026/neonatal-cholestasis-3"]
    n3: ["za-paediatric-2026/neonatal-cholestasis-4"]
    n4: ["za-paediatric-2026/neonatal-cholestasis-5"]
    n5: ["za-paediatric-2026/neonatal-cholestasis-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Pale stools and conjugated jaundice in a newborn" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Pale stools, dark urine,<br/>enlarged liver or poor growth<br/>in a jaundiced infant"]
    n1["Promptly assess conjugated<br/>bilirubin and investigate<br/>cholestasis"]
    n2{"Biliary atresia or another<br/>surgical cause suspected?"}
    n3["Refer urgently for surgical<br/>assessment. The guideline aims<br/>for biliary atresia surgery<br/>before 60 days"]
    n4["Evaluate causes including<br/>hepatitis or prolonged<br/>parenteral nutrition"]
    n5["If cholestasis persists, assess<br/>fat absorption and vitamins A,<br/>D, E and K with the specialist<br/>team"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n4 --> n5
```

Adapted for free, non-profit use from chapter 19 of the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. Apply the local neonatal protocol and involve the treating neonatal team.
