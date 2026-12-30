---
title: "Stopping vaping or smokeless tobacco"
license: us-government-work
diagram:
  summary: "Distinguish treatment for stopping electronic nicotine use from recommending it as a way to stop smoking."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Tobacco use"}, {"name": "Nicotine dependence"}]
  specialties: ["Addiction medicine", "Family medicine"]
  systems: ["Respiratory system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-tobacco-2026/r7", "va-tobacco-2026/r9", "va-tobacco-2026/r8", "va-tobacco-2026/r12"]
    path0: ["va-tobacco-2026/r7"]
    path1: ["va-tobacco-2026/r9", "va-tobacco-2026/r8"]
    path2: ["va-tobacco-2026/r12"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Stopping vaping or smokeless tobacco" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which product is the target?"}
    decision -->|"Electronic nicotine products"| path0["Consider varenicline or<br/>nicotine replacement"]
    decision -->|"Smokeless tobacco"| path1["Offer varenicline. Nicotine<br/>replacement is another option"]
    decision -->|"Considering vaping to quit<br/>tobacco"| path2["Electronic nicotine delivery<br/>is discouraged"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
