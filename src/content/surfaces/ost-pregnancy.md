---
title: "Starting or continuing opioid treatment in pregnancy"
license: cc-by-4.0
diagram:
  summary: "Prioritise access and co-manage care with obstetrics when pregnancy is identified."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Opioid use disorder"}]
  specialties: ["Obstetrics", "Addiction medicine"]
  systems: ["Reproductive system", "Mental health"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["nz-ost-2025/early"]
    n1: ["nz-ost-2025/choice"]
    n2: ["nz-ost-2025/choice"]
    n3: ["nz-ost-2025/early", "nz-ost-2025/choice"]
    n4: ["nz-ost-2025/pregdose"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Starting or continuing opioid treatment in pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Prioritise treatment and<br/>coordinate with maternity care"]
    n1{"Already stable on methadone or<br/>buprenorphine?"}
    n2["Discuss safety and generally<br/>continue the current medicine"]
    n3["Choose treatment together<br/>promptly. Monitor withdrawal<br/>during buprenorphine induction"]
    n4["Maintain stability. Avoid dose<br/>cuts aimed only at preventing<br/>neonatal withdrawal"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 --> n4
```

Adapted from Te Pou (2025), [New Zealand Practice Guidelines for Opioid Substitution Treatment](https://www.health.govt.nz/publications/new-zealand-practice-guidelines-for-opioid-substitution-treatment-2025), Wellington, Ministry of Health. These decisions apply to New Zealand services.
