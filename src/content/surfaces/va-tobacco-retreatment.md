---
title: "Readiness and return to tobacco use"
license: us-government-work
diagram:
  summary: "Choose support based on readiness, return to use or maintenance of abstinence."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Tobacco use"}, {"name": "Nicotine dependence"}]
  specialties: ["Addiction medicine", "Family medicine"]
  systems: ["Respiratory system"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults"]
  boxes:
    decision: ["va-tobacco-2026/r19", "va-tobacco-2026/r20", "va-tobacco-2026/r18", "va-tobacco-2026/r5"]
    path0: ["va-tobacco-2026/r19", "va-tobacco-2026/r20"]
    path1: ["va-tobacco-2026/r18"]
    path2: ["va-tobacco-2026/r5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Readiness and return to tobacco use" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"What is happening with the<br/>quit attempt?"}
    decision -->|"Not ready to quit soon"| path0["Discuss nicotine replacement<br/>or varenicline"]
    decision -->|"Returned to tobacco"| path1["Offer another course of<br/>counselling and medication<br/>now"]
    decision -->|"Maintaining abstinence on<br/>sustained-release bupropion"| path2["Consider extending treatment<br/>beyond 12 weeks"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
