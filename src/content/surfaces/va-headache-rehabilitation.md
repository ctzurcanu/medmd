---
title: "Physical treatment and headache prevention"
license: us-government-work
diagram:
  summary: "Distinguish headache treatment from strategies to reduce future episodes."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Migraine"}, {"name": "Cervicogenic headache"}, {"name": "Tension-type headache"}]
  specialties: ["Neurology"]
  systems: ["Nervous system"]
  stages: ["Treatment", "Prevention"]
  patients: ["Adults"]
  boxes:
    decision: ["va-headache-2023/r42", "va-headache-2023/r43", "va-headache-2023/r47"]
    path0: ["va-headache-2023/r42"]
    path1: ["va-headache-2023/r43"]
    path2: ["va-headache-2023/r47"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Physical treatment and headache prevention" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which approach is being<br/>assessed?"}
    decision -->|"Migraine, tension-type or<br/>cervicogenic headache"| path0["Consider physical therapy"]
    decision -->|"Preventing migraine or<br/>tension-type headache"| path1["Consider aerobic exercise or<br/>progressive strengthening"]
    decision -->|"Dietary trigger testing"| path2["Avoid IgG panels to direct<br/>food avoidance"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
