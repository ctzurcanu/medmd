---
title: "Thermal support for a preterm infant in hospital"
license: za-ndoh
diagram:
  summary: "Select a monitored thermal environment according to clinical stability."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Prematurity"}, {"name": "Neonatal thermal instability"}]
  specialties: ["Neonatology"]
  systems: ["Whole body"]
  stages: ["Treatment"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-paediatric-2026/preterm-thermal-support-1"]
    n1: ["za-paediatric-2026/preterm-thermal-support-2"]
    n2: ["za-paediatric-2026/preterm-thermal-support-3"]
    n3: ["za-paediatric-2026/preterm-thermal-support-4"]
    n4: ["za-paediatric-2026/preterm-thermal-support-5"]
    n5: ["za-paediatric-2026/preterm-thermal-support-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Thermal support for a preterm infant in hospital" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Infant born before 37 completed<br/>weeks"]
    n1{"Clinically well with stable<br/>vital signs?"}
    n2["Initiate kangaroo mother care<br/>with temperature checks"]
    n3["Arrange high-level neonatal<br/>care with appropriate thermal<br/>support such as an incubator"]
    n4["Check axillary or anterior<br/>abdominal skin temperature<br/>against the 36.5 to 37.5 °C<br/>target"]
    n5["Adjust thermal support for age<br/>and weight and continue<br/>observation"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 --> n4
    n4 --> n5
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
