---
title: "Recognising a suspicious mole or pigmented nail change"
license: ogl-3.0
diagram:
  summary: "Look beyond lesion diameter when assessing possible melanoma."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Melanoma"}]
  specialties: ["General practice", "Dermatology"]
  systems: ["Skin"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["scot-referral-2025/mole-nail-referral-1"]
    n1: ["scot-referral-2025/mole-nail-referral-2"]
    n2: ["scot-referral-2025/mole-nail-referral-3"]
    n3: ["scot-referral-2025/mole-nail-referral-4"]
    n4: ["scot-referral-2025/mole-nail-referral-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Recognising a suspicious mole or pigmented nail change" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Pigmented lesion of skin or<br/>nail"]
    n1{"New mole from age 40, a mole<br/>unlike the others, or<br/>asymmetry, irregular edges,<br/>uneven colour or evolution?"}
    n2["Assess for melanoma and refer<br/>urgently if suspicious"]
    n3{"Diameter over 6 mm or evolving<br/>nail pigment touching or<br/>involving the nail fold?"}
    n4["Small size does not exclude<br/>melanoma. Review other<br/>suspicious changes and refer if<br/>concerned"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n2
    n3 -->|"No"| n4
```

Adapted from the [Scottish Government referral guidelines](https://www.gov.scot/publications/scottish-referral-guidelines-suspected-cancer-2025/). These are selected Scottish referral criteria. Use local pathways and escalate clinical concern even when individual criteria are absent. Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
