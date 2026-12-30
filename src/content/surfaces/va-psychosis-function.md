---
title: "Community care and function in schizophrenia"
license: us-government-work
diagram:
  summary: "Match community services to the patient’s functional needs and goals. Several options may apply."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Psychosis"}, {"name": "Schizophrenia"}]
  specialties: ["Psychiatry"]
  systems: ["Mental health"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults"]
  boxes:
    decision: ["va-scz-2023/r20", "va-scz-2023/r19", "va-scz-2023/r21", "va-scz-2023/r23", "va-scz-2023/r24"]
    path0: ["va-scz-2023/r20"]
    path1: ["va-scz-2023/r19"]
    path2: ["va-scz-2023/r21"]
    path3: ["va-scz-2023/r23", "va-scz-2023/r24"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Community care and function in schizophrenia" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which need is most pressing?"}
    decision -->|"Severe impairment or repeated<br/>admission risk"| path0["Use Assertive Community<br/>Treatment"]
    decision -->|"Relapse prevention"| path1["Offer a psychosocial<br/>intervention to the primary<br/>support person or family"]
    decision -->|"Employment goal"| path2["Offer Individual Placement<br/>and Support"]
    decision -->|"Cognitive or social deficits"| path3["Match cognitive or skills<br/>training to the impairment"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
