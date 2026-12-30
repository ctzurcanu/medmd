---
title: "Procedural options for migraine"
license: us-government-work
diagram:
  summary: "Consider the exact clinical indication. Closure for other cardiovascular indications is a separate question."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Migraine"}]
  specialties: ["Neurology"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-headache-2023/r34", "va-headache-2023/r38", "va-headache-2023/r40"]
    path0: ["va-headache-2023/r34"]
    path1: ["va-headache-2023/r38"]
    path2: ["va-headache-2023/r40"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Procedural options for migraine" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which intervention is being<br/>considered?"}
    decision -->|"Greater occipital nerve block<br/>for an attack"| path0["Consider for acute migraine"]
    decision -->|"Pulsed upper cervical<br/>treatment or sphenopalatine<br/>block"| path1["Evidence is inconclusive for<br/>chronic migraine"]
    decision -->|"Closing a patent foramen<br/>ovale solely for migraine"| path2["Closure is discouraged"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
