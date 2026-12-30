---
title: "Measuring and monitoring high blood pressure"
license: us-government-work
diagram:
  summary: "Use a defined office measurement technique and plan how additional measurements will inform care."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hypertension"}]
  specialties: ["Cardiology", "Family medicine"]
  systems: ["Cardiovascular system"]
  stages: ["Diagnosis", "Follow-up"]
  patients: ["Adults"]
  boxes:
    decision: ["va-htn-2026/r1", "va-htn-2026/r2", "va-htn-2026/r3"]
    path0: ["va-htn-2026/r1"]
    path1: ["va-htn-2026/r2"]
    path2: ["va-htn-2026/r3"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Measuring and monitoring high blood pressure" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which measurement decision is<br/>needed?"}
    decision -->|"Automated office reading"| path0["Wait five minutes. Average<br/>three readings at least 30<br/>seconds apart"]
    decision -->|"Additional readings needed"| path1["Consider home, ambulatory or<br/>office monitoring"]
    decision -->|"Self-monitoring at home"| path2["Offer support alongside<br/>monitoring"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
