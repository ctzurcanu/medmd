---
title: "Itching with or without a visible rash"
license: za-ndoh
diagram:
  summary: "Look for a systemic cause, address dry skin and reassess persistent itch."
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pruritus"}, {"name": "Dry skin"}]
  specialties: ["Dermatology", "General practice"]
  systems: ["Skin"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["za-phc-2026/itch"]
    n1: ["za-phc-2026/itch"]
    n2: ["za-phc-2026/itch", "za-phc-2026/dry-skin"]
    n3: ["za-phc-2026/dry-skin"]
    n4: ["za-phc-2026/dry-skin"]
    n5: ["za-phc-2026/itch"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Itching with or without a visible rash" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"History and skin examination<br/>suggest systemic illness or<br/>malignancy?"}
    n1["Refer for further assessment"]
    n2{"Address the cause and limit<br/>scratching. Dry skin present?"}
    n3["Use a soap substitute and a<br/>separate leave-on emollient"]
    n4{"Improving by two weeks?"}
    n5["Continue care for the<br/>underlying cause"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n1
```

Adapted from South Africa’s primary care treatment guidelines, December 2026 edition. The section numbers refer to the national primary care manual.
