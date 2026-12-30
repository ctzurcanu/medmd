---
title: "Eye discharge in a newborn"
license: za-ndoh
diagram:
  summary: "Identify urgent referral signs and follow-up intervals after symptoms develop."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Ophthalmia neonatorum"}]
  specialties: ["Neonatology", "Ophthalmology"]
  systems: ["Sense organs"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Newborns"]
  boxes:
    n0: ["za-phc-2026/neonatal-eye"]
    n1: ["za-phc-2026/neonatal-eye"]
    n2: ["za-phc-2026/neonatal-eye", "za-phc-2026/sticky"]
    n3: ["za-phc-2026/neonatal-eye", "za-phc-2026/sticky"]
    n4: ["za-phc-2026/sticky"]
    n5: ["za-phc-2026/sticky"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Eye discharge in a newborn" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Abundant pus, swollen lids or<br/>hazy cornea?"}
    n1["Begin emergency treatment and<br/>refer urgently"]
    n2{"Mild purulent discharge?"}
    n3["Immediate systemic and local<br/>care. Review in one day"]
    n4["Assess and treat locally under<br/>the neonatal protocol"]
    n5["Urgently refer if no response<br/>within two days or urgent signs<br/>appear"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"Sticky without pus"| n4
    n3 --> n5
    n4 --> n5
```

For symptoms after birth. See [known maternal gonorrhoea exposure](../newborn-gonorrhoea-exposure/) and [routine eye prophylaxis](../newborn-eye-prophylaxis/) for different starting points.

Adapted from South Africa’s primary care treatment guidelines, December 2026 edition. The section numbers refer to the national primary care manual.
