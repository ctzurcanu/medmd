---
title: "Thyroid nodules requiring rapid assessment"
license: ogl-3.0
diagram:
  summary: "Check for airway compromise, rapid growth and risk factors in a person with a thyroid nodule."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Thyroid cancer"}]
  specialties: ["General practice", "Endocrinology", "Otolaryngology"]
  systems: ["Endocrine system"]
  stages: ["Diagnosis"]
  patients: ["Children", "Adolescents", "Adults"]
  boxes:
    n0: ["scot-referral-2025/thyroid-lump-referral-1"]
    n1: ["scot-referral-2025/thyroid-lump-referral-2"]
    n2: ["scot-referral-2025/thyroid-lump-referral-3"]
    n3: ["scot-referral-2025/thyroid-lump-referral-4"]
    n4: ["scot-referral-2025/thyroid-lump-referral-5"]
    n5: ["scot-referral-2025/thyroid-lump-referral-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Thyroid nodules requiring rapid assessment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Thyroid nodule with airway<br/>compromise?"}
    n1["Arrange emergency care<br/>immediately"]
    n2{"Rapid enlargement, unexplained<br/>hoarseness or enlarged cervical<br/>lymph nodes?"}
    n3{"Age 16 or younger, previous<br/>neck irradiation or family<br/>history of endocrine tumours?"}
    n4["Refer urgently to the head and<br/>neck service for suspected<br/>cancer"]
    n5["Use the local thyroid nodule<br/>assessment pathway"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n4
    n2 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
