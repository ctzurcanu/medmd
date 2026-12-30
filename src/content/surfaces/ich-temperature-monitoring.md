---
title: "Temperature monitoring during the first week after brain haemorrhage"
license: cc-by-4.0
diagram:
  summary: "Apply the temperature component of the expert panel’s acute intracerebral haemorrhage protocol."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Intracerebral haemorrhage"}]
  specialties: ["Neurology", "Intensive care"]
  systems: ["Nervous system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["ich-care-consensus/ich-temperature-monitoring-1"]
    n1: ["ich-care-consensus/ich-temperature-monitoring-2"]
    n2: ["ich-care-consensus/ich-temperature-monitoring-3"]
    n3: ["ich-care-consensus/ich-temperature-monitoring-4"]
    n4: ["ich-care-consensus/ich-temperature-monitoring-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Temperature monitoring during the first week after brain haemorrhage" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Monitor temperature every four<br/>hours for seven days after<br/>intracerebral haemorrhage"]
    n1{"Temperature at least 37.5 °C?"}
    n2["Initiate antipyretic treatment<br/>under the stroke protocol"]
    n3["Reassess with a goal below 37.5<br/>°C within an hour of starting<br/>treatment"]
    n4["Continue scheduled temperature<br/>checks and clinical review"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 --> n3
    n3 --> n4
```

Independent adaptation of selected text from [Parry-Jones et al. (2024)](https://doi.org/10.1177/23969873231220235) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
