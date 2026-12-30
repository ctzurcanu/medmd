---
title: "Leprosy follow-up after treatment"
license: cc-by-nc-sa-4.0
diagram:
  summary: "A completed course does not end the risk of reactions and nerve damage."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Leprosy"}]
  specialties: ["Infectious diseases", "Dermatology"]
  systems: ["Skin", "Nervous system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["br-leprosy-2022/return"]
    n1: ["br-leprosy-2022/ongoing"]
    n2: ["br-leprosy-2022/ongoing"]
    n3: ["br-leprosy-2022/persist"]
    n4: ["br-leprosy-2022/persist"]
    n5: ["br-leprosy-2022/return"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Leprosy follow-up after treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Explain the ongoing risk of<br/>reactions and nerve injury"]
    n1{"Is a reaction continuing at<br/>discharge?"}
    n2["Schedule continued care and<br/>nerve assessments while it<br/>persists"]
    n3{"Do remaining lesions raise<br/>doubt about treatment response?"}
    n4["Arrange specialist assessment"]
    n5["Return for new symptoms or<br/>concerns"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted in English from the Brazilian Ministry of Health’s 2022 leprosy protocol for care in Brazil.
