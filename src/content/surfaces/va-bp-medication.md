---
title: "Selecting blood pressure medicines"
license: us-government-work
diagram:
  summary: "Confirm the components and tolerated doses of the existing regimen before selecting an additional medicine."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hypertension"}]
  specialties: ["Cardiology", "Family medicine"]
  systems: ["Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-htn-2026/r11", "va-htn-2026/r12", "va-htn-2026/r13"]
    path0: ["va-htn-2026/r11"]
    path1: ["va-htn-2026/r12"]
    path2: ["va-htn-2026/r13"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Selecting blood pressure medicines" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which treatment setting<br/>applies?"}
    decision -->|"Starting treatment"| path0["Choose an appropriate<br/>first-line class"]
    decision -->|"Age 65 or older"| path1["Consider a thiazide-type<br/>diuretic"]
    decision -->|"Uncontrolled on maximal<br/>tolerated triple therapy"| path2["Consider adding<br/>spironolactone or amiloride"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
