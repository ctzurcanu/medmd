---
title: "Preventing secondary injury after severe childhood head trauma"
license: za-ndoh
diagram:
  summary: "Review early physiological targets during the first 24 to 48 hours of specialist care."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Traumatic brain injury"}]
  specialties: ["Paediatrics", "Intensive care"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["za-paediatric-2026/child-tbi-perfusion-1"]
    n1: ["za-paediatric-2026/child-tbi-perfusion-2"]
    n2: ["za-paediatric-2026/child-tbi-perfusion-3"]
    n3: ["za-paediatric-2026/child-tbi-perfusion-4"]
    n4: ["za-paediatric-2026/child-tbi-perfusion-5"]
    n5: ["za-paediatric-2026/child-tbi-perfusion-6"]
    n6: ["za-paediatric-2026/child-tbi-perfusion-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Preventing secondary injury after severe childhood head trauma" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child with severe traumatic<br/>brain injury and Glasgow Coma<br/>Scale below nine. Arrange<br/>specialist centre management"]
    n1["Secure the airway and avoid low<br/>oxygen, low blood pressure,<br/>fever, low glucose and excess<br/>carbon dioxide"]
    n2["Aim for arterial carbon dioxide<br/>of 35 to 40 mmHg and avoid<br/>prophylactic hyperventilation"]
    n3{"Is intracranial pressure<br/>monitoring available?"}
    n4["Use monitored pressure to guide<br/>cerebral perfusion goals"]
    n5["Use the unit’s age-adjusted<br/>arterial pressure target and<br/>reassess frequently"]
    n6["Use isotonic resuscitation<br/>fluids for raised intracranial<br/>pressure and review analgesia<br/>and sedation objectively"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n6
    n5 --> n6
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
