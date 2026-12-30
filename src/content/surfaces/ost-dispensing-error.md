---
title: "An opioid treatment dispensing error"
license: cc-by-4.0
diagram:
  summary: "Coordinate urgent assessment, contact attempts and documentation after an incorrect dose."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Opioid use disorder"}]
  specialties: ["Addiction medicine"]
  systems: ["Mental health"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["nz-ost-2025/error"]
    n1: ["nz-ost-2025/under"]
    n2: ["nz-ost-2025/over"]
    n3: ["nz-ost-2025/over"]
    n4: ["nz-ost-2025/unreachable"]
    n5: ["nz-ost-2025/error", "nz-ost-2025/unreachable"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "An opioid treatment dispensing error" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Immediately alert the patient<br/>and prescriber or specialist<br/>service. Which error?"}
    n1["Arrange return for the balance<br/>today only"]
    n2{"Arrange urgent assessment. Call<br/>an ambulance if needed. Can the<br/>patient be reached?"}
    n3["Warn against driving or further<br/>substance use. Coordinate safe<br/>transfer if needed"]
    n4["Hand ongoing contact attempts<br/>to the prescriber or delegate"]
    n5["Document actions and send an<br/>incident report"]
    n0 -->|"Too little"| n1
    n0 -->|"Too much"| n2
    n1 --> n5
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n5
    n4 --> n5
```

Suspected opioid overdose requires emergency care. See [Opioid overdose](../opioid-overdose/).

Adapted from Te Pou (2025), [New Zealand Practice Guidelines for Opioid Substitution Treatment](https://www.health.govt.nz/publications/new-zealand-practice-guidelines-for-opioid-substitution-treatment-2025), Wellington, Ministry of Health. These decisions apply to New Zealand services.
