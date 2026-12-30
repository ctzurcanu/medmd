---
title: "Blunt eye injury or suspected penetration"
license: za-ndoh
diagram:
  summary: "Look for structural damage, loss of vision and retained foreign bodies that require immediate referral."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Eye injury"}, {"name": "Ocular foreign body"}]
  specialties: ["Ophthalmology", "Emergency medicine"]
  systems: ["Sense organs"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["za-phc-2026/shield", "za-phc-2026/projectile"]
    n1: ["za-phc-2026/trauma-ref"]
    n2: ["za-phc-2026/shield", "za-phc-2026/trauma-ref"]
    n3: ["za-phc-2026/trauma-ref"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Blunt eye injury or suspected penetration" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Protect without pressure.<br/>Penetration, embedded material<br/>or intraocular fragment<br/>suspected?"}
    n1["Immediate ophthalmic referral"]
    n2{"Damage to the eye or lid<br/>margin, abnormal vision or<br/>restricted movement?"}
    n3["Complete clinical examination.<br/>Review daily if managed locally"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n1
    n2 -->|"No"| n3
```

Adapted from South Africa’s primary care treatment guidelines, December 2026 edition. The section numbers refer to the national primary care manual.
