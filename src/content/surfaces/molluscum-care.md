---
title: "Molluscum contagiosum"
license: za-ndoh
diagram:
  summary: "Assess lesion location, extent and immune status before recommending observation."
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Molluscum contagiosum"}]
  specialties: ["Dermatology", "General practice"]
  systems: ["Skin"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["za-phc-2026/moll-ref"]
    n1: ["za-phc-2026/moll-ref"]
    n2: ["za-phc-2026/moll-ref"]
    n3: ["za-phc-2026/moll-ref"]
    n4: ["za-phc-2026/moll-ref"]
    n5: ["za-phc-2026/moll-ref"]
    n6: ["za-phc-2026/moll"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Molluscum contagiosum" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Any lesions near the eye?"}
    n1["Arrange ophthalmology review"]
    n2{"Genital involvement?"}
    n3["Provide sexual health<br/>counselling and partner care"]
    n4{"Extensive disease or failure of<br/>initial care?"}
    n5["Refer for specialist assessment"]
    n6["Assess immune status. For a few<br/>non-genital lesions with intact<br/>immunity, allow healing<br/>without squeezing"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from South Africa’s primary care treatment guidelines, December 2026 edition. The section numbers refer to the national primary care manual.
