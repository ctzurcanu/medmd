---
title: "VA/DoD blood pressure treatment goals"
license: us-government-work
diagram:
  summary: "These are treatment goals from the 2026 VA/DoD guideline for primary care. Diagnostic thresholds are a separate question."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hypertension"}]
  specialties: ["Cardiology", "Family medicine"]
  systems: ["Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-htn-2026/r4", "va-htn-2026/r5", "va-htn-2026/r6"]
    path0: ["va-htn-2026/r4"]
    path1: ["va-htn-2026/r5"]
    path2: ["va-htn-2026/r6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "VA/DoD blood pressure treatment goals" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which component is being<br/>addressed?"}
    decision -->|"Systolic pressure"| path0["Aim below 130 mm Hg if<br/>appropriate for this person"]
    decision -->|"Diastolic pressure, age 30 or<br/>older"| path1["Consider a target below 90 mm<br/>Hg"]
    decision -->|"Considering a lower diastolic<br/>goal"| path2["No clear preference between<br/>under 80 and under 90 mm Hg"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
