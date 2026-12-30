---
title: "Referral for a new discrete breast lump"
license: ogl-3.0
diagram:
  summary: "Distinguish a true new lump from generalised swelling and apply Scottish referral criteria."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Breast cancer"}]
  specialties: ["General practice", "Surgery"]
  systems: ["Breast"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/new-breast-lump-referral-1"]
    n1: ["scot-referral-2025/new-breast-lump-referral-2"]
    n2: ["scot-referral-2025/new-breast-lump-referral-3"]
    n3: ["scot-referral-2025/new-breast-lump-referral-4"]
    n4: ["scot-referral-2025/new-breast-lump-referral-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Referral for a new discrete breast lump" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["New discrete breast lump"]
    n1{"Male patient or age at least 30<br/>years?"}
    n2["Refer urgently for suspected<br/>breast cancer"]
    n3{"Associated axillary lump,<br/>suspicious nipple or skin<br/>change, or significant family<br/>history?"}
    n4["Consider a breast clinic<br/>referral outside the suspected<br/>cancer pathway"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n2
    n3 -->|"No"| n4
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
