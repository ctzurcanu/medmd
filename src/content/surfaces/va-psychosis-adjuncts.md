---
title: "Adjuncts to treatment for psychosis"
license: us-government-work
diagram:
  summary: "These interventions supplement ongoing psychiatric treatment."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Psychosis"}, {"name": "Schizophrenia"}]
  specialties: ["Psychiatry"]
  systems: ["Mental health"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-scz-2023/r32", "va-scz-2023/r33", "va-scz-2023/r30", "va-scz-2023/r31"]
    path0: ["va-scz-2023/r32"]
    path1: ["va-scz-2023/r33"]
    path2: ["va-scz-2023/r30", "va-scz-2023/r31"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Adjuncts to treatment for psychosis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"What is the treatment<br/>context?"}
    decision -->|"Early or prodromal psychosis"| path0["Consider CBT for psychosis<br/>alongside medication"]
    decision -->|"Established schizophrenia"| path1["Discuss psychological<br/>treatment alongside<br/>medication"]
    decision -->|"Physical activity adjunct"| path2["Consider aerobic exercise or<br/>yoga"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
