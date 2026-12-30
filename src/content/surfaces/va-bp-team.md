---
title: "Team support for hypertension"
license: us-government-work
diagram:
  summary: "Match the support offered to the barriers identified at follow-up."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hypertension"}]
  specialties: ["Cardiology", "Family medicine"]
  systems: ["Cardiovascular system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    decision: ["va-htn-2026/r7", "va-htn-2026/r8", "va-htn-2026/r9"]
    path0: ["va-htn-2026/r7"]
    path1: ["va-htn-2026/r8"]
    path2: ["va-htn-2026/r9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Team support for hypertension" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Where is additional support<br/>needed?"}
    decision -->|"Medication management"| path0["Consider pharmacist-led<br/>review"]
    decision -->|"Ongoing blood pressure care"| path1["Consider nurse-led support"]
    decision -->|"Nutrition plan"| path2["Consider dietitian-led care"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
