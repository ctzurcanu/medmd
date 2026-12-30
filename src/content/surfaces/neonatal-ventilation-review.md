---
title: "Escalating respiratory support in the neonatal unit"
license: za-ndoh
diagram:
  summary: "Use blood gases alongside oxygenation to recognise ventilatory failure during neonatal hospital care."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Neonatal respiratory distress"}]
  specialties: ["Neonatology"]
  systems: ["Respiratory system"]
  stages: ["Treatment"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/neonatal-ventilation-review-1"]
    n1: ["za-paediatric-2026/neonatal-ventilation-review-2"]
    n2: ["za-paediatric-2026/neonatal-ventilation-review-3"]
    n3: ["za-paediatric-2026/neonatal-ventilation-review-4"]
    n4: ["za-paediatric-2026/neonatal-ventilation-review-5"]
    n5: ["za-paediatric-2026/neonatal-ventilation-review-6"]
    n6: ["za-paediatric-2026/neonatal-ventilation-review-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Escalating respiratory support in the neonatal unit" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Newborn with respiratory<br/>distress under continuous<br/>monitoring and specialist care"]
    n1{"PaCO₂ above 55 mmHg with<br/>uncompensated respiratory<br/>acidosis and pH at or below<br/>7.20?"}
    n2["Escalate urgently for<br/>ventilatory support<br/>irrespective of oxygen<br/>saturation"]
    n3{"Unable to maintain saturation<br/>of 90% or arterial oxygen of 60<br/>mmHg despite inspired oxygen of<br/>at least 60%?"}
    n4["Arrange urgent ventilatory<br/>support and specialist referral"]
    n5["With good respiratory drive,<br/>CO₂ at most 55 mmHg and<br/>pneumothorax excluded, assess<br/>suitability for nasal CPAP"]
    n6["Continue close gas, acid-base<br/>and saturation monitoring and<br/>escalate deterioration"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n6
    n4 --> n5
    n5 --> n6
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
