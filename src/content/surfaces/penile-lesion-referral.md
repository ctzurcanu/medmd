---
title: "When a persistent penile lesion requires cancer assessment"
license: ogl-3.0
diagram:
  summary: "Consider infection alongside persistent discharge, ulceration and a penile mass."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Penile cancer"}]
  specialties: ["General practice", "Urology"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/penile-lesion-referral-1"]
    n1: ["scot-referral-2025/penile-lesion-referral-2"]
    n2: ["scot-referral-2025/penile-lesion-referral-3"]
    n3: ["scot-referral-2025/penile-lesion-referral-4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When a persistent penile lesion requires cancer assessment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Unexplained bleeding or<br/>persistent discharge from<br/>beneath the foreskin?"}
    n1["Refer urgently to urology for<br/>suspected cancer"]
    n2{"Mass or ulcer after exclusion<br/>of a sexually transmitted<br/>infection, or persistent lesion<br/>after treatment of one?"}
    n3["Assess alternative causes and<br/>review persistence"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n1
    n2 -->|"No"| n3
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
