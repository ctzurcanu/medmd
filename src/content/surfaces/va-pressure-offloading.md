---
title: "Protecting heels and sacrum from pressure"
license: us-government-work
diagram:
  summary: "Select protection for the site at risk. Other clinical reasons for positioning require separate assessment."
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pressure injury"}]
  specialties: ["Wound care", "Nursing"]
  systems: ["Skin"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    decision: ["va-pip-2026/r12", "va-pip-2026/r10", "va-pip-2026/r14", "va-pip-2026/r16"]
    path0: ["va-pip-2026/r12"]
    path1: ["va-pip-2026/r10"]
    path2: ["va-pip-2026/r14", "va-pip-2026/r16"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Protecting heels and sacrum from pressure" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"What is the prevention<br/>target?"}
    decision -->|"Heel"| path0["Add a heel offloading device"]
    decision -->|"Sacrum in a person at risk"| path1["Consider a preventive foam<br/>dressing"]
    decision -->|"Position in bed"| path2["No single tilt schedule is<br/>established. Avoid routine<br/>prone positioning solely for<br/>prevention"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
