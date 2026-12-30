---
title: "Nipple changes and persistent breast inflammation"
license: ogl-3.0
diagram:
  summary: "Identify suspicious nipple or skin findings while prioritising a possible abscess."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Breast cancer"}, {"name": "Paget disease of the breast"}]
  specialties: ["General practice", "Surgery"]
  systems: ["Breast"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/nipple-change-referral-1"]
    n1: ["scot-referral-2025/nipple-change-referral-2"]
    n2: ["scot-referral-2025/nipple-change-referral-3"]
    n3: ["scot-referral-2025/nipple-change-referral-4"]
    n4: ["scot-referral-2025/nipple-change-referral-5"]
    n5: ["scot-referral-2025/nipple-change-referral-6"]
    n6: ["scot-referral-2025/nipple-change-referral-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Nipple changes and persistent breast inflammation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["New nipple changes or breast<br/>inflammation"]
    n1{"Acute breast abscess suspected?"}
    n2["Discuss immediately with the<br/>breast or on-call surgical team"]
    n3{"Serosanguinous discharge, new<br/>fixed unilateral nipple<br/>inversion, skin tethering,<br/>orange-peel skin or new<br/>unexplained ulcer?"}
    n4{"Unilateral nipple eczema<br/>persisting after two weeks of<br/>moderately potent topical<br/>steroid or inflammation<br/>persisting or recurring after<br/>one antibiotic course?"}
    n5["Refer urgently to the breast<br/>service for suspected cancer"]
    n6["Check for a suspicious lump and<br/>follow the local breast symptom<br/>pathway"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n5
    n3 -->|"No"| n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
