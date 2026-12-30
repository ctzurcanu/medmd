---
title: "When a child needs specialist procedural sedation"
license: za-ndoh
diagram:
  summary: "Recognise high-risk features before choosing a sedation setting for a painful procedure."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Procedural sedation"}]
  specialties: ["Paediatrics", "Anaesthesiology"]
  systems: ["Whole body"]
  stages: ["Prevention"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["za-paediatric-2026/child-procedural-sedation-risk-1"]
    n1: ["za-paediatric-2026/child-procedural-sedation-risk-2"]
    n2: ["za-paediatric-2026/child-procedural-sedation-risk-3"]
    n3: ["za-paediatric-2026/child-procedural-sedation-risk-4"]
    n4: ["za-paediatric-2026/child-procedural-sedation-risk-5"]
    n5: ["za-paediatric-2026/child-procedural-sedation-risk-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When a child needs specialist procedural sedation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess illness severity,<br/>airway, consciousness,<br/>neurological and<br/>cardiorespiratory status"]
    n1{"Severe disease, anticipated<br/>difficult airway, raised<br/>intracranial pressure, impaired<br/>consciousness, cardiac<br/>dysfunction, obesity or a<br/>congenital syndrome?"}
    n2["Refer for experienced sedation<br/>care or general anaesthesia<br/>assessment"]
    n3["Check fasting guidance,<br/>monitoring, equipment and team<br/>ability to manage airway and<br/>circulatory compromise"]
    n4{"Can the team meet safety needs<br/>and complete the procedure<br/>without undue distress?"}
    n5["Plan preparation, distraction<br/>and analgesia for the expected<br/>pain, duration and need for<br/>immobility"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n2
```

Independent, free, non-profit adaptation of the [South African National Department of Health paediatric hospital guidance](https://www.health.gov.za/wp-content/uploads/2026/08/Paediatric-STGs-and-EML-2025-2029-Cycle-Updated-July-2026.pdf). Selected clinical decisions from the 2026 update. Follow local protocols and referral arrangements.
