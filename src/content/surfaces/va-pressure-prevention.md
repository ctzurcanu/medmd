---
title: "Preventing pressure injuries in care settings"
license: us-government-work
diagram:
  summary: "Combine the prevention measures that match the person’s risk and care setting."
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pressure injury"}]
  specialties: ["Wound care", "Nursing"]
  systems: ["Skin"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    decision: ["va-pip-2026/r6", "va-pip-2026/r8", "va-pip-2026/r7", "va-pip-2026/r9"]
    path0: ["va-pip-2026/r6"]
    path1: ["va-pip-2026/r8"]
    path2: ["va-pip-2026/r7"]
    path3: ["va-pip-2026/r9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Preventing pressure injuries in care settings" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Where is prevention needed?"}
    decision -->|"All care settings"| path0["Build an individualized<br/>prevention plan"]
    decision -->|"Person at risk"| path1["Include family and carers in<br/>teaching"]
    decision -->|"Intensive care"| path2["Consider early mobilization"]
    decision -->|"High risk in hospital or<br/>residential care"| path3["Consider a reactive or<br/>alternating air surface over<br/>foam"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
