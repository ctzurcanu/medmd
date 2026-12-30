---
title: "Bleeding from the nose in primary care"
license: za-ndoh
diagram:
  summary: "Check the response to compression and assess recurrent episodes for an underlying cause."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Epistaxis"}]
  specialties: ["Otorhinolaryngology", "General practice"]
  systems: ["Sense organs"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["za-phc-2026/pinch"]
    n1: ["za-phc-2026/pinch"]
    n2: ["za-phc-2026/recur"]
    n3: ["za-phc-2026/pinch"]
    n4: ["za-phc-2026/recur"]
    n5: ["za-phc-2026/recur"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Bleeding from the nose in primary care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Apply continuous pressure to<br/>the soft sides of the nose for<br/>5–10 minutes"]
    n1{"Has bleeding stopped?"}
    n2{"Investigate the cause. Is<br/>bleeding recurrent?"}
    n3["Escalate for clinician-led<br/>bleeding control. Refer if<br/>ongoing"]
    n4["Refer for evaluation including<br/>systemic causes"]
    n5["Address the likely cause"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 -->|"Yes"| n4
    n2 -->|"No"| n5
```

For a stable patient with a suspected anterior bleed. See [nosebleed history](../nosebleed-history/) for the initial questions.

Adapted from South Africa’s primary care treatment guidelines, December 2026 edition. The section numbers refer to the national primary care manual.
