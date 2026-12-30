---
title: "Continuing opioid treatment in residential care"
license: cc-by-4.0
diagram:
  summary: "Prepare for changes in consent and prescribing when an older person needs long-term care."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Opioid use disorder"}]
  specialties: ["Geriatrics", "Addiction medicine"]
  systems: ["Mental health"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Older adults"]
  boxes:
    n0: ["nz-ost-2025/future"]
    n1: ["nz-ost-2025/entry"]
    n2: ["nz-ost-2025/entry"]
    n3: ["nz-ost-2025/future"]
    n4: ["nz-ost-2025/entry"]
    n5: ["nz-ost-2025/entry"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Continuing opioid treatment in residential care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Discuss advance planning and<br/>support for future decisions"]
    n1{"Entering aged or dementia care?"}
    n2{"Coordinate the two care teams.<br/>Does the facility need<br/>prescribing authority?"}
    n3["Include future care needs in<br/>the current recovery plan"]
    n4["Arrange authorisation through<br/>the specialist service"]
    n5["Include the specialist team in<br/>multidisciplinary reviews"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"Anticipated"| n3
    n2 -->|"Yes"| n4
    n2 -->|"No"| n5
    n4 --> n5
```

Adapted from Te Pou (2025), [New Zealand Practice Guidelines for Opioid Substitution Treatment](https://www.health.govt.nz/publications/new-zealand-practice-guidelines-for-opioid-substitution-treatment-2025), Wellington, Ministry of Health. These decisions apply to New Zealand services.
