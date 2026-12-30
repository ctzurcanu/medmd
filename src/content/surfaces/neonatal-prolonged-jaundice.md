---
title: "Investigating prolonged newborn jaundice"
license: za-ndoh
diagram:
  summary: "Evaluate thyroid disease, infection and metabolic causes before attributing persistent jaundice to breast milk."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Neonatal jaundice"}]
  specialties: ["Neonatology"]
  systems: ["Blood", "Digestive system"]
  stages: ["Diagnosis"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/neonatal-prolonged-jaundice-1"]
    n1: ["za-paediatric-2026/neonatal-prolonged-jaundice-2"]
    n2: ["za-paediatric-2026/neonatal-prolonged-jaundice-3"]
    n3: ["za-paediatric-2026/neonatal-prolonged-jaundice-4"]
    n4: ["za-paediatric-2026/neonatal-prolonged-jaundice-5"]
    n5: ["za-paediatric-2026/neonatal-prolonged-jaundice-6"]
    n6: ["za-paediatric-2026/neonatal-prolonged-jaundice-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Investigating prolonged newborn jaundice" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Jaundice beyond 14 days at term<br/>or 21 days after preterm birth.<br/>Investigate red flags earlier"]
    n1["Measure bilirubin fractions and<br/>check thyroid function, urine<br/>culture and infection history"]
    n2{"Conjugated bilirubin raised or<br/>signs of obstruction?"}
    n3["Arrange prompt liver and<br/>biliary assessment"]
    n4{"Poor feeding, vomiting, low<br/>glucose or poor growth<br/>suggesting galactosaemia?"}
    n5["Urgently involve metabolic<br/>specialists for safe<br/>lactose-free feeding and<br/>confirmatory testing"]
    n6["Review results and refer<br/>persistent or unexplained cases<br/>before assuming breast milk<br/>jaundice"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted for free, non-profit use from chapter 19 of the South African National Department of Health’s *Paediatric Hospital Level Standard Treatment Guidelines*, July 2026 update. Apply the local neonatal protocol and involve the treating neonatal team.
