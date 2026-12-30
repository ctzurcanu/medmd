---
title: "Early detection of pressure injuries"
license: us-government-work
diagram:
  summary: "Choose the assessment according to the information needed. The imaging options are adjuncts to clinical assessment."
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pressure injury"}]
  specialties: ["Wound care", "Nursing"]
  systems: ["Skin"]
  stages: ["Screening", "Diagnosis"]
  patients: ["Adults"]
  boxes:
    decision: ["va-pip-2026/r1", "va-pip-2026/r2", "va-pip-2026/r3", "va-pip-2026/r4"]
    path0: ["va-pip-2026/r1"]
    path1: ["va-pip-2026/r2", "va-pip-2026/r3"]
    path2: ["va-pip-2026/r4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Early detection of pressure injuries" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"What needs assessment?"}
    decision -->|"Risk of skin damage"| path0["Use a validated risk tool"]
    decision -->|"Early tissue changes"| path1["Consider moisture measurement<br/>or thermography"]
    decision -->|"Team recognition"| path2["Teach staff to identify and<br/>classify injuries"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
