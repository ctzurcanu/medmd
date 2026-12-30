---
title: "Pulmonary rehabilitation and remote support"
license: us-government-work
diagram:
  summary: "Assess eligibility for rehabilitation before discussing remote delivery or additional support."
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic obstructive pulmonary disease"}]
  specialties: ["Respiratory medicine"]
  systems: ["Respiratory system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    decision: ["va-copd-2026/r17", "va-copd-2026/r18", "va-copd-2026/r19"]
    path0: ["va-copd-2026/r17"]
    path1: ["va-copd-2026/r18"]
    path2: ["va-copd-2026/r19"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Pulmonary rehabilitation and remote support" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"What decision is needed?"}
    decision -->|"Stable, symptomatic on<br/>medication or after admission<br/>for an exacerbation"| path0["Offer pulmonary<br/>rehabilitation"]
    decision -->|"Choosing a delivery setting"| path1["Consider remote pulmonary<br/>rehabilitation"]
    decision -->|"Additional ongoing support"| path2["Consider telehealth alongside<br/>usual care"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
