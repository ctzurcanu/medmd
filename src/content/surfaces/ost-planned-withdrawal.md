---
title: "Planning a voluntary taper of opioid treatment"
license: cc-by-4.0
diagram:
  summary: "Discuss readiness, stability during a gradual taper and support after stopping treatment."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Opioid use disorder"}]
  specialties: ["Addiction medicine"]
  systems: ["Mental health"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["nz-ost-2025/plan", "nz-ost-2025/return"]
    n1: ["nz-ost-2025/taper"]
    n2: ["nz-ost-2025/plan"]
    n3: ["nz-ost-2025/taper", "nz-ost-2025/return"]
    n4: ["nz-ost-2025/taper"]
    n5: ["nz-ost-2025/return"]
    n6: ["nz-ost-2025/return"]
    n7: ["nz-ost-2025/return"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Planning a voluntary taper of opioid treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Discuss goals, risks, barriers,<br/>naloxone and ongoing support.<br/>Ready to taper?"}
    n1{"Agree a gradual taper. Are<br/>mood, pain and cravings stable?"}
    n2["Address barriers and review<br/>readiness with the person"]
    n3["Respect pauses. Arrange extra<br/>support for 3–6 months after<br/>stopping"]
    n4["Review with the prescriber and<br/>pharmacist. Pause or reverse<br/>reductions if needed"]
    n5{"Opioid use resumed?"}
    n6["Offer prompt readmission"]
    n7["Continue relapse prevention and<br/>peer support"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 -->|"Yes"| n3
    n1 -->|"No"| n4
    n3 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

For adults outside pregnancy. Discuss withdrawal with the treating service before changing treatment.

Adapted from Te Pou (2025), [New Zealand Practice Guidelines for Opioid Substitution Treatment](https://www.health.govt.nz/publications/new-zealand-practice-guidelines-for-opioid-substitution-treatment-2025), Wellington, Ministry of Health. These decisions apply to New Zealand services.
