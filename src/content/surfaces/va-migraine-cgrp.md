---
title: "CGRP-directed migraine therapy"
license: us-government-work
diagram:
  summary: "The same medicine can have different evidence for immediate relief and prevention. These are the VA/DoD 2023 conclusions."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Migraine"}]
  specialties: ["Neurology"]
  systems: ["Nervous system"]
  stages: ["Treatment", "Prevention"]
  patients: ["Adults"]
  boxes:
    decision: ["va-headache-2023/r22", "va-headache-2023/r5", "va-headache-2023/r6", "va-headache-2023/r13", "va-headache-2023/r16"]
    path0: ["va-headache-2023/r22"]
    path1: ["va-headache-2023/r5", "va-headache-2023/r6"]
    path2: ["va-headache-2023/r13", "va-headache-2023/r16"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "CGRP-directed migraine therapy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"What is the treatment goal?"}
    decision -->|"Acute attack"| path0["Consider ubrogepant or<br/>rimegepant"]
    decision -->|"Episodic or chronic<br/>prevention"| path1["Offer an indicated CGRP<br/>antibody"]
    decision -->|"Oral prevention of episodic<br/>attacks"| path2["Consider atogepant. The 2023<br/>review was inconclusive for<br/>rimegepant"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
