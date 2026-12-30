---
title: "Chemical splash in the eye"
license: za-ndoh
diagram:
  summary: "Start irrigation immediately and use surface pH to guide further emergency care."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chemical eye injury"}]
  specialties: ["Ophthalmology", "Emergency medicine"]
  systems: ["Sense organs"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["za-phc-2026/wash", "za-phc-2026/burn-ref"]
    n1: ["za-phc-2026/wash"]
    n2: ["za-phc-2026/ph"]
    n3: ["za-phc-2026/ph"]
    n4: ["za-phc-2026/burn-ref"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Chemical splash in the eye" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Emergency. Start irrigation<br/>immediately and arrange urgent<br/>referral"]
    n1["Irrigate away from the other<br/>eye for at least 30 minutes and<br/>until pH is near 7.4"]
    n2{"Still normal 5 minutes after<br/>stopping?"}
    n3["Resume irrigation. Check for<br/>retained material if pH<br/>repeatedly changes"]
    n4["Ensure referral within 12<br/>hours. No take-home anaesthetic<br/>drops"]
    n0 --> n1
    n1 --> n2
    n2 -->|"No"| n3
    n2 -->|"Yes"| n4
    n3 --> n1
```

Adapted from South Africa’s primary care treatment guidelines, December 2026 edition. The section numbers refer to the national primary care manual.
