---
title: "Reducing future COPD risk"
license: us-government-work
diagram:
  summary: "Review tobacco use and vaccination separately when working to reduce future exacerbations."
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic obstructive pulmonary disease"}]
  specialties: ["Respiratory medicine"]
  systems: ["Respiratory system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    decision: ["va-copd-2026/r4", "va-copd-2026/r5", "va-copd-2026/r6"]
    path0: ["va-copd-2026/r4"]
    path1: ["va-copd-2026/r5"]
    path2: ["va-copd-2026/r6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reducing future COPD risk" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"What modifiable risk is<br/>present?"}
    decision -->|"Ongoing smoking"| path0["Aim for sustained abstinence"]
    decision -->|"Considering vaping as a<br/>substitute"| path1["Do not routinely substitute<br/>electronic nicotine delivery"]
    decision -->|"Respiratory infection risk"| path2["Review influenza,<br/>pneumococcal and COVID-19<br/>vaccination"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
