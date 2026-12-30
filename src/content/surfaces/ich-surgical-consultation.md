---
title: "Early neurosurgical consultation after intracerebral haemorrhage"
license: cc-by-4.0
diagram:
  summary: "Use an example of a local consultation rule alongside acute stroke care. These criteria do not determine eligibility for surgery."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Intracerebral haemorrhage"}]
  specialties: ["Neurology", "Neurosurgery"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ich-care-consensus/ich-surgical-consultation-1"]
    n1: ["ich-care-consensus/ich-surgical-consultation-2"]
    n2: ["ich-care-consensus/ich-surgical-consultation-3"]
    n3: ["ich-care-consensus/ich-surgical-consultation-4"]
    n4: ["ich-care-consensus/ich-surgical-consultation-5"]
    n5: ["ich-care-consensus/ich-surgical-consultation-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Early neurosurgical consultation after intracerebral haemorrhage" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Confirmed intracerebral<br/>haemorrhage. Activate the acute<br/>care protocol and assess the<br/>need for immediate<br/>neurosurgical input"]
    n1{"Before this event, modified<br/>Rankin score at most two and a<br/>reasonable prognosis?"}
    n2{"Glasgow Coma Scale at most 13,<br/>supratentorial bleed at least<br/>20 mL, posterior fossa bleed or<br/>third or fourth ventricular<br/>obstruction?"}
    n3["Discuss urgently with<br/>neurosurgery under the proposed<br/>criteria"]
    n4["Use local consultation criteria<br/>and clinical judgement. Seek<br/>urgent advice for concerning<br/>findings"]
    n5["Decide individually with the<br/>team whether evacuation or<br/>ventricular drainage is<br/>appropriate"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n5
    n4 --> n5
```

Independent adaptation of selected text from [Parry-Jones et al. (2024)](https://doi.org/10.1177/23969873231220235) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
