---
title: "Early services for first-episode psychosis"
license: us-government-work
diagram:
  summary: "Organize specialist care and family support around the first episode, with vocational support where relevant."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Psychosis"}, {"name": "Schizophrenia"}]
  specialties: ["Psychiatry"]
  systems: ["Mental health"]
  stages: ["Screening", "Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-scz-2023/r1", "va-scz-2023/r3", "va-scz-2023/r4", "va-scz-2023/r5"]
    path0: ["va-scz-2023/r1"]
    path1: ["va-scz-2023/r3", "va-scz-2023/r4"]
    path2: ["va-scz-2023/r5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Early services for first-episode psychosis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Where is the person in the<br/>care pathway?"}
    decision -->|"Suspected psychosis in<br/>specialty mental health care"| path0["Consider a validated<br/>screening tool"]
    decision -->|"First episode identified"| path1["Arrange early intervention<br/>and involve the family"]
    decision -->|"Employment is a goal"| path2["Consider Individual Placement<br/>and Support"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
