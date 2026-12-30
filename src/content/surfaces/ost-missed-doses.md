---
title: "Missed daily doses of opioid treatment"
license: cc-by-4.0
diagram:
  summary: "Decide when a New Zealand pharmacist must wait for clinical reassessment before dispensing resumes."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Opioid use disorder"}]
  specialties: ["Addiction medicine"]
  systems: ["Mental health"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["nz-ost-2025/alert"]
    n1: ["nz-ost-2025/alert"]
    n2: ["nz-ost-2025/missed"]
    n3: ["nz-ost-2025/missed", "nz-ost-2025/resume"]
    n4: ["nz-ost-2025/missed"]
    n5: ["nz-ost-2025/resume"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Missed daily doses of opioid treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Signs of intoxication?"}
    n1["Withhold doses and alert the<br/>treating team for assessment"]
    n2{"More than one consecutive daily<br/>dose missed?"}
    n3{"Notify the team. At least 3<br/>methadone or 4 daily<br/>buprenorphine doses missed?"}
    n4["Follow the dispensing plan. No<br/>replacement without prescriber<br/>approval"]
    n5["Hold further doses until<br/>clinical review and<br/>authorisation to restart"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 -->|"Yes"| n5
    n3 -->|"No"| n4
```

Daily oral methadone or sublingual buprenorphine only. This chart addresses dispensing authorisation. It does not calculate a restart dose. Suspected overdose requires emergency care.

Adapted from Te Pou (2025), [New Zealand Practice Guidelines for Opioid Substitution Treatment](https://www.health.govt.nz/publications/new-zealand-practice-guidelines-for-opioid-substitution-treatment-2025), Wellington, Ministry of Health. These decisions apply to New Zealand services.
