---
title: "Cluster headache prevention and stimulation"
license: us-government-work
diagram:
  summary: "Check the cluster pattern, the purpose of treatment and the type of stimulation being considered."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Cluster headache"}]
  specialties: ["Neurology"]
  systems: ["Nervous system"]
  stages: ["Treatment", "Prevention"]
  patients: ["Adults"]
  boxes:
    decision: ["va-headache-2023/r28", "va-headache-2023/r29", "va-headache-2023/r41", "va-headache-2023/r39"]
    path0: ["va-headache-2023/r28"]
    path1: ["va-headache-2023/r29"]
    path2: ["va-headache-2023/r41"]
    path3: ["va-headache-2023/r39"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Cluster headache prevention and stimulation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which cluster headache<br/>decision?"}
    decision -->|"Episodic prevention"| path0["Consider galcanezumab"]
    decision -->|"Chronic prevention"| path1["Galcanezumab is discouraged"]
    decision -->|"Acute episodic attack"| path2["Consider noninvasive vagus<br/>stimulation"]
    decision -->|"Implanted sphenopalatine<br/>stimulator"| path3["Generally avoid"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
