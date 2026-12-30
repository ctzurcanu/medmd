---
title: "Supporting pressure injury healing"
license: us-government-work
diagram:
  summary: "For an established pressure injury, separate support for smoking cessation and oral nutrition from claims about particular diets."
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pressure injury"}]
  specialties: ["Wound care", "Nursing"]
  systems: ["Skin"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-pip-2026/r18", "va-pip-2026/r19", "va-pip-2026/r20"]
    path0: ["va-pip-2026/r18"]
    path1: ["va-pip-2026/r19"]
    path2: ["va-pip-2026/r20"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Supporting pressure injury healing" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which modifiable factor is<br/>relevant?"}
    decision -->|"Smoking"| path0["Offer cessation support"]
    decision -->|"Oral nutritional<br/>supplementation"| path1["Consider combined calories,<br/>protein and micronutrients"]
    decision -->|"Special diet alone"| path2["Evidence does not establish<br/>superiority"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
