---
title: "Long-term oxygen for COPD"
license: us-government-work
diagram:
  summary: "In outpatients, moderate resting hypoxemia with chronic hypoxia-related cardiopulmonary or blood complications also qualifies for long-term therapy."
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic obstructive pulmonary disease"}]
  specialties: ["Respiratory medicine"]
  systems: ["Respiratory system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-copd-2026/r15", "va-copd-2026/r16"]
    path0: ["va-copd-2026/r15"]
    path1: ["va-copd-2026/r16"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Long-term oxygen for COPD" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"What pattern of hypoxemia is<br/>documented?"}
    decision -->|"Severe chronic resting<br/>hypoxemia"| path0["Provide long-term oxygen<br/>therapy"]
    decision -->|"Moderate resting hypoxemia<br/>with chronic heart, lung or<br/>blood effects of hypoxia"| path0
    decision -->|"Isolated exercise hypoxemia"| path1["Long-term oxygen is generally<br/>discouraged"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
