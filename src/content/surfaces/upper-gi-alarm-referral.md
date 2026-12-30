---
title: "Swallowing difficulty and weight loss in upper digestive cancer"
license: ogl-3.0
diagram:
  summary: "Select urgent upper gastrointestinal assessment for persistent dysphagia or a concerning symptom cluster."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Oesophageal cancer"}, {"name": "Gastric cancer"}]
  specialties: ["General practice", "Gastroenterology"]
  systems: ["Digestive system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/upper-gi-alarm-referral-1"]
    n1: ["scot-referral-2025/upper-gi-alarm-referral-2"]
    n2: ["scot-referral-2025/upper-gi-alarm-referral-3"]
    n3: ["scot-referral-2025/upper-gi-alarm-referral-4"]
    n4: ["scot-referral-2025/upper-gi-alarm-referral-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Swallowing difficulty and weight loss in upper digestive cancer" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Persistent or progressive<br/>difficulty swallowing, distinct<br/>from a lump sensation?"}
    n1["Refer urgently for suspected<br/>oesophageal or gastric cancer"]
    n2{"Age 55 or older with weight<br/>loss of at least 5% or strong<br/>clinical suspicion of weight<br/>loss?"}
    n3{"Upper abdominal pain, early<br/>fullness, reflux, indigestion,<br/>nausea or vomiting?"}
    n4["Review other warning signs and<br/>investigate ongoing symptoms"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 -->|"Yes"| n1
    n3 -->|"No"| n4
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
