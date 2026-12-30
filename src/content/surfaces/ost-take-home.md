---
title: "Assessing take-home opioid treatment"
license: cc-by-4.0
diagram:
  summary: "Review stability, household safety and changes to supervised dispensing in New Zealand."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Opioid use disorder"}]
  specialties: ["Addiction medicine"]
  systems: ["Mental health"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["nz-ost-2025/home"]
    n1: ["nz-ost-2025/home", "nz-ost-2025/flex"]
    n2: ["nz-ost-2025/home"]
    n3: ["nz-ost-2025/change"]
    n4: ["nz-ost-2025/change"]
    n5: ["nz-ost-2025/flex"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Assessing take-home opioid treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Stable and able to manage doses<br/>safely at home?"}
    n1["Give written safety<br/>requirements and agree on an<br/>observation schedule"]
    n2["Review supervision and storage<br/>risks with patient, family and<br/>pharmacy"]
    n3{"New safety concern?"}
    n4["Verify concerns with patient.<br/>Explain any changes and how to<br/>regain access"]
    n5["Record the decision and arrange<br/>review"]
    n0 -->|"Yes"| n1
    n0 -->|"Uncertain"| n2
    n1 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n5
```

Adapted from Te Pou (2025), [New Zealand Practice Guidelines for Opioid Substitution Treatment](https://www.health.govt.nz/publications/new-zealand-practice-guidelines-for-opioid-substitution-treatment-2025), Wellington, Ministry of Health. These decisions apply to New Zealand services.
