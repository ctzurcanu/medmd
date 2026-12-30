---
title: "Adjuncts for pressure injury healing"
license: us-government-work
diagram:
  summary: "These are separate options for specialist review. No sequence or relative ranking is implied."
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pressure injury"}]
  specialties: ["Wound care", "Nursing"]
  systems: ["Skin"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-pip-2026/r23", "va-pip-2026/r24", "va-pip-2026/r27", "va-pip-2026/r26"]
    path0: ["va-pip-2026/r23"]
    path1: ["va-pip-2026/r24"]
    path2: ["va-pip-2026/r27"]
    path3: ["va-pip-2026/r26"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Adjuncts for pressure injury healing" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which specialized treatment<br/>is under review?"}
    decision -->|"Negative pressure"| path0["Consider suitability and<br/>preferences"]
    decision -->|"Electrical stimulation"| path1["Consider wound stimulation"]
    decision -->|"Platelet-rich plasma"| path2["Consider for selected<br/>patients"]
    decision -->|"Surgery"| path3["No particular approach is<br/>favored by the evidence"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
