---
title: "Quitting tobacco during mental health treatment"
license: us-government-work
diagram:
  summary: "The medication comparison is specific to stable mental health conditions."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Tobacco use"}, {"name": "Nicotine dependence"}]
  specialties: ["Addiction medicine", "Family medicine"]
  systems: ["Respiratory system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-tobacco-2026/r22", "va-tobacco-2026/r23", "va-tobacco-2026/r24", "va-tobacco-2026/r25"]
    path0: ["va-tobacco-2026/r22", "va-tobacco-2026/r23"]
    path1: ["va-tobacco-2026/r24"]
    path2: ["va-tobacco-2026/r25"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Quitting tobacco during mental health treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"What coexisting condition<br/>needs consideration?"}
    decision -->|"Stable mental health<br/>condition"| path0["Offer medication. Prefer<br/>varenicline over single-agent<br/>nicotine replacement or<br/>bupropion"]
    decision -->|"Serious mental illness"| path1["Tailor counselling to both<br/>conditions"]
    decision -->|"Receiving substance or<br/>alcohol treatment"| path2["Treat tobacco use<br/>concurrently"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
