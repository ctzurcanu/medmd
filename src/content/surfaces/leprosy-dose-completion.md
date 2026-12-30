---
title: "Completing leprosy treatment in Brazil"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Check the recorded classification and supervised monthly doses of the standard multidrug regimen."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Leprosy"}]
  specialties: ["Infectious diseases", "Dermatology"]
  systems: ["Skin", "Nervous system"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["br-leprosy-2022/count"]
    n1: ["br-leprosy-2022/count"]
    n2: ["br-leprosy-2022/count"]
    n3: ["br-leprosy-2022/finish"]
    n4: ["br-leprosy-2022/finish", "br-leprosy-2022/persist"]
    n5: ["br-leprosy-2022/count"]
    n6: ["br-leprosy-2022/persist"]
    n7: ["br-leprosy-2022/finish"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Completing leprosy treatment in Brazil" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Which classification has been<br/>confirmed?"}
    n1["Six monthly doses within nine<br/>months"]
    n2["Twelve monthly doses within<br/>eighteen months"]
    n3{"All supervised doses documented<br/>within the interval?"}
    n4{"Complete clinical and nerve<br/>assessment. Is response<br/>uncertain?"}
    n5["Completion criteria unmet.<br/>Review the treatment record"]
    n6["Arrange specialist assessment<br/>of persistent lesions"]
    n7["Plan discharge and follow-up"]
    n0 -->|"Paucibacillary"| n1
    n0 -->|"Multibacillary"| n2
    n1 --> n3
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 -->|"Yes"| n6
    n4 -->|"No"| n7
```

Use the Brazilian classification recorded by the treating service. See [follow-up after treatment](../leprosy-follow-up/).

Adapted in English from the Brazilian Ministry of Health’s 2022 leprosy protocol for care in Brazil.
