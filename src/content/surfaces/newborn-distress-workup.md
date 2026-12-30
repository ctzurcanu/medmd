---
title: "Investigating respiratory distress in a newborn"
license: za-ndoh
diagram:
  summary: "Investigate cardiopulmonary and metabolic causes while supporting a distressed newborn."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Neonatal respiratory distress"}]
  specialties: ["Neonatology"]
  systems: ["Respiratory system"]
  stages: ["Diagnosis"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/newborn-distress-workup-1"]
    n1: ["za-paediatric-2026/newborn-distress-workup-2"]
    n2: ["za-paediatric-2026/newborn-distress-workup-3"]
    n3: ["za-paediatric-2026/newborn-distress-workup-4"]
    n4: ["za-paediatric-2026/newborn-distress-workup-5"]
    n5: ["za-paediatric-2026/newborn-distress-workup-6"]
    n6: ["za-paediatric-2026/newborn-distress-workup-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Investigating respiratory distress in a newborn" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Newborn with rapid breathing,<br/>recession, grunting or central<br/>cyanosis"]
    n1["Stabilise, minimise handling<br/>and arrange neonatal high or<br/>intensive care where available"]
    n2["Monitor oxygenation, perfusion,<br/>temperature and glucose and<br/>check haematocrit"]
    n3["Use chest imaging to look for a<br/>pulmonary cause"]
    n4{"Possible cardiac cause?"}
    n5["Seek echocardiography where<br/>available and specialist<br/>assessment"]
    n6["Treat the cause while<br/>monitoring gas exchange and<br/>clinical response"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
    n5 --> n6
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
