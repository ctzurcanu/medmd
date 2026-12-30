---
title: "Soft tissue masses that warrant sarcoma referral"
license: ogl-3.0
diagram:
  summary: "Use growth, depth, texture and previous treatment at the site to identify suspicious masses."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Soft tissue sarcoma"}]
  specialties: ["General practice", "Orthopaedics", "Surgery"]
  systems: ["Musculoskeletal system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/soft-tissue-mass-referral-1"]
    n1: ["scot-referral-2025/soft-tissue-mass-referral-2"]
    n2: ["scot-referral-2025/soft-tissue-mass-referral-3"]
    n3: ["scot-referral-2025/soft-tissue-mass-referral-4"]
    n4: ["scot-referral-2025/soft-tissue-mass-referral-5"]
    n5: ["scot-referral-2025/soft-tissue-mass-referral-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Soft tissue masses that warrant sarcoma referral" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Soft tissue mass in an adult"]
    n1{"Rapid growth over weeks or<br/>months, deep or fixed position,<br/>hard irregular surface or<br/>fungation?"}
    n2["Use the urgent local sarcoma<br/>referral pathway"]
    n3{"At least 5 cm unless<br/>longstanding, or at a previous<br/>excision or radiotherapy site?"}
    n4{"Ultrasound suspicious for<br/>sarcoma?"}
    n5["Review the history and local<br/>imaging pathway, especially for<br/>a changing lesion"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n2
    n3 -->|"No"| n4
    n4 -->|"Yes"| n2
    n4 -->|"No"| n5
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
