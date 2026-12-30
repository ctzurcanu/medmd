---
title: "Nappy rash involving the skin folds"
license: za-ndoh
diagram:
  summary: "Use the distribution of a rash to consider candidiasis and arrange reassessment."
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Nappy rash"}, {"name": "Candidiasis"}]
  specialties: ["Dermatology", "Paediatrics"]
  systems: ["Skin"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Infants", "Children"]
  boxes:
    n0: ["za-phc-2026/nappy"]
    n1: ["za-phc-2026/nappy", "za-phc-2026/folds"]
    n2: ["za-phc-2026/folds"]
    n3: ["za-phc-2026/nappy"]
    n4: ["za-phc-2026/folds"]
    n5: ["za-phc-2026/nappy"]
    n6: ["za-phc-2026/folds"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Nappy rash involving the skin folds" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Change soiled nappies promptly<br/>and let the area dry"]
    n1{"Does the rash involve skin<br/>folds?"}
    n2["Consider Candida and topical<br/>antifungal care beneath the<br/>barrier"]
    n3["Use a zinc barrier at each<br/>change"]
    n4{"Improving after 3 days?"}
    n5["Maintain skin protection"]
    n6["Refer for reassessment"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from South Africa’s primary care treatment guidelines, December 2026 edition. The section numbers refer to the national primary care manual.
