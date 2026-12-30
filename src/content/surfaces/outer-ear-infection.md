---
title: "Diffuse or focal outer ear infection"
license: za-ndoh
diagram:
  summary: "Distinguish a painful boil from diffuse inflammation after excluding middle ear disease."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Otitis externa"}]
  specialties: ["Otorhinolaryngology", "General practice"]
  systems: ["Sense organs"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["za-phc-2026/outer"]
    n1: ["za-phc-2026/outer"]
    n2: ["za-phc-2026/outer"]
    n3: ["za-phc-2026/canal"]
    n4: ["za-phc-2026/canal"]
    n5: ["za-phc-2026/canal"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Diffuse or focal outer ear infection" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Has suppurative middle ear<br/>infection been excluded?"}
    n1["Assess the middle ear before<br/>treating as otitis externa"]
    n2{"Which finding predominates?"}
    n3["Keep ear clean and dry. Use<br/>prescribed topical care"]
    n4["Assess for oral antibiotics<br/>under the local protocol"]
    n5["Refer if treatment fails"]
    n0 -->|"No"| n1
    n0 -->|"Yes"| n2
    n2 -->|"Diffuse canal inflammation"| n3
    n2 -->|"Boil near the entrance"| n4
    n3 --> n5
    n4 --> n5
```

For uncomplicated presentations. See [persistent ear discharge](../discharging-ear/) for spreading infection and other warning signs.

Adapted from South Africa’s primary care treatment guidelines, December 2026 edition. The section numbers refer to the national primary care manual.
