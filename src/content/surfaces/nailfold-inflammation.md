---
title: "Acute and chronic nailfold inflammation"
license: za-ndoh
diagram:
  summary: "Distinguish a focal abscess from chronic wet-work exposure and look for secondary infection."
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Paronychia"}]
  specialties: ["Dermatology", "General practice"]
  systems: ["Skin"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["za-phc-2026/nail", "za-phc-2026/wet"]
    n1: ["za-phc-2026/nail"]
    n2: ["za-phc-2026/wet"]
    n3: ["za-phc-2026/wet-inf"]
    n4: ["za-phc-2026/wet-inf"]
    n5: ["za-phc-2026/wet"]
    n6: ["za-phc-2026/wet-inf"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Acute and chronic nailfold inflammation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Which nailfold pattern fits?"}
    n1["Arrange clinical drainage<br/>assessment and address nail<br/>trauma"]
    n2["Reduce wet work and detergent<br/>exposure. Protect hands"]
    n3{"Pain or tenderness?"}
    n4["Assess secondary infection and<br/>antibiotic need"]
    n5["Review prescribed topical<br/>therapy"]
    n6["Refer if symptoms persist<br/>despite treatment"]
    n0 -->|"Acute collection of pus"| n1
    n0 -->|"Persistent swelling and lifting"| n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n4 --> n6
    n5 --> n6
```

Adapted from South Africa’s primary care treatment guidelines, December 2026 edition. The section numbers refer to the national primary care manual.
