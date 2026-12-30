---
title: "Renal interventions for hypertension"
license: us-government-work
diagram:
  summary: "Revascularization for stenosis and denervation for difficult blood pressure control address different clinical questions."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hypertension"}]
  specialties: ["Cardiology", "Family medicine"]
  systems: ["Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-htn-2026/r20", "va-htn-2026/r21"]
    path0: ["va-htn-2026/r20"]
    path1: ["va-htn-2026/r21"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Renal interventions for hypertension" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which renal intervention is<br/>under consideration?"}
    decision -->|"Angioplasty or stent for<br/>coexisting renal artery<br/>stenosis"| path0["Prefer medication for blood<br/>pressure control"]
    decision -->|"Denervation for uncontrolled<br/>or resistant hypertension"| path1["Only consider in selected<br/>patients with eGFR above 40"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
