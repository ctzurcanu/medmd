---
title: "Pain and sedation review in paediatric intensive care"
license: za-ndoh
diagram:
  summary: "Assess pain before sedation and select the respiratory component of the comfort score by ventilation status."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Paediatric intensive care sedation"}]
  specialties: ["Paediatrics", "Intensive care"]
  systems: ["Nervous system"]
  stages: ["Follow-up"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["za-paediatric-2026/picu-comfort-review-1"]
    n1: ["za-paediatric-2026/picu-comfort-review-2"]
    n2: ["za-paediatric-2026/picu-comfort-review-3"]
    n3: ["za-paediatric-2026/picu-comfort-review-4"]
    n4: ["za-paediatric-2026/picu-comfort-review-5"]
    n5: ["za-paediatric-2026/picu-comfort-review-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Pain and sedation review in paediatric intensive care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess pain with an<br/>age-appropriate validated<br/>measure and optimise analgesia"]
    n1["Use caregiver presence,<br/>distraction, less noise and<br/>grouped care to reduce distress"]
    n2{"When using COMFORT-B, is the<br/>child intubated?"}
    n3["Use the respiratory response<br/>component for a ventilated<br/>child"]
    n4["Use the crying component for a<br/>spontaneously breathing child"]
    n5["Use one respiratory component<br/>only. Reassess sedation every<br/>four to eight hours and review<br/>hypotension and delirium risk"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n5
    n4 --> n5
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
