---
title: "Persistent voice, throat and oral changes"
license: ogl-3.0
diagram:
  summary: "Check the airway first, then identify persistent symptoms needing urgent assessment."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Head and neck cancer"}]
  specialties: ["General practice", "Otolaryngology"]
  systems: ["Head and neck"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/persistent-throat-symptoms-1"]
    n1: ["scot-referral-2025/persistent-throat-symptoms-2"]
    n2: ["scot-referral-2025/persistent-throat-symptoms-3"]
    n3: ["scot-referral-2025/persistent-throat-symptoms-4"]
    n4: ["scot-referral-2025/persistent-throat-symptoms-5"]
    n5: ["scot-referral-2025/persistent-throat-symptoms-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Persistent voice, throat and oral changes" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Upper airway compromise such as<br/>stridor?"}
    n1["Arrange emergency care<br/>immediately"]
    n2{"Unexplained symptoms for at<br/>least three weeks?"}
    n3{"Constant hoarseness at age 35<br/>or above, constant one-sided<br/>throat pain, painful<br/>swallowing, neck or parotid<br/>lump, suspicious oral patch,<br/>ulcer or swelling?"}
    n4["Refer urgently to the head and<br/>neck service for suspected<br/>cancer"]
    n5["Assess other causes and review<br/>unresolved symptoms"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n5
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
