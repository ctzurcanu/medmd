---
title: "Reviewing inhaled steroids in COPD"
license: us-government-work
diagram:
  summary: "Check exacerbation history and blood eosinophils before withdrawing an inhaled steroid. This pathway covers COPD."
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic obstructive pulmonary disease"}]
  specialties: ["Respiratory medicine"]
  systems: ["Respiratory system"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults"]
  boxes:
    decision: ["va-copd-2026/r9", "va-copd-2026/r11", "va-copd-2026/r10"]
    path0: ["va-copd-2026/r9"]
    path1: ["va-copd-2026/r11"]
    path2: ["va-copd-2026/r10"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reviewing inhaled steroids in COPD" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which treatment decision<br/>applies?"}
    decision -->|"Exacerbation treated with<br/>systemic steroids or<br/>antibiotics in the past year"| path0["Use triple therapy to reduce<br/>exacerbations"]
    decision -->|"No exacerbation in a year and<br/>eosinophils under 300<br/>cells/µL on inhaled steroids"| path1["Consider monitored steroid<br/>withdrawal in selected<br/>patients"]
    decision -->|"Inhaled steroid plus<br/>long-acting beta agonist<br/>alone"| path2["Avoid this two-drug regimen<br/>as sole COPD therapy"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
