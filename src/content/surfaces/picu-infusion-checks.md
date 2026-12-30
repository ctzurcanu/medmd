---
title: "Reviewing an intravenous infusion in paediatric intensive care"
license: za-ndoh
diagram:
  summary: "Check compatibility and stability before using a diluted ICU medicine."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Intravenous therapy"}]
  specialties: ["Paediatrics", "Intensive care"]
  systems: ["Whole body"]
  stages: ["Prevention"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["za-paediatric-2026/picu-infusion-checks-1"]
    n1: ["za-paediatric-2026/picu-infusion-checks-2"]
    n2: ["za-paediatric-2026/picu-infusion-checks-3"]
    n3: ["za-paediatric-2026/picu-infusion-checks-4"]
    n4: ["za-paediatric-2026/picu-infusion-checks-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reviewing an intravenous infusion in paediatric intensive care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Identify the medicine, proposed<br/>diluent and other agents<br/>sharing the infusion system"]
    n1["Check compatibility, light<br/>exposure, stability after<br/>dilution and the properties of<br/>the administration set"]
    n2{"Do the proposed fluid and<br/>delivery conditions meet the<br/>medicine requirements?"}
    n3["Use the verified infusion<br/>conditions and account for the<br/>fluid administered"]
    n4["Resolve compatibility or<br/>stability concerns before using<br/>the proposed combination"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
