---
title: "Adverse effects of antipsychotics"
license: us-government-work
diagram:
  summary: "Identify the adverse effect and review risks and interactions with the prescribing team."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Psychosis"}, {"name": "Schizophrenia"}]
  specialties: ["Psychiatry"]
  systems: ["Mental health"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-scz-2023/r40", "va-scz-2023/r15", "va-scz-2023/r16", "va-scz-2023/r17"]
    path0: ["va-scz-2023/r40", "va-scz-2023/r15"]
    path1: ["va-scz-2023/r16"]
    path2: ["va-scz-2023/r17"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Adverse effects of antipsychotics" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which adverse effect needs<br/>review?"}
    decision -->|"Metabolic effects"| path0["Offer lifestyle support and<br/>review medication options"]
    decision -->|"Tardive dyskinesia"| path1["Consider a VMAT2 inhibitor<br/>trial"]
    decision -->|"Excess saliva on clozapine"| path2["Consider a supervised trial<br/>of diphenhydramine"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
