---
title: "Choosing an HPV vaccine course in Canada"
license: ogl-canada
diagram:
  summary: "Use age, ongoing exposure and immune status to assess a new course of nine-valent vaccine."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Human papillomavirus infection"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Children", "Adolescents", "Adults"]
  boxes:
    n0: ["cig-4-9/a49hpvvaccinecours1"]
    n1: ["cig-4-9/a49hpvvaccinecours2"]
    n2: ["cig-4-9/a49hpvvaccinecours2"]
    n3: ["cig-4-9/a49hpvvaccinecours2"]
    n4: ["cig-4-9/a49hpvvaccinecours2"]
    n5: ["cig-4-9/a49hpvvaccinecours2"]
    n6: ["cig-4-9/a49hpvvaccinecours2"]
    n7: ["cig-4-9/a49hpvvaccinecours2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Choosing an HPV vaccine course in Canada" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Age 9 or older. Establish<br/>indication by age"}
    n1{"Living with HIV or<br/>immunocompromised?"}
    n2{"Ongoing risk and shared<br/>decision to vaccinate?"}
    n3["Three doses at 0, 2 and 6<br/>months"]
    n4{"Age at start?"}
    n5["Revisit if risk changes"]
    n6["One dose. Discuss a second if<br/>appropriate"]
    n7["Two doses at least 24 weeks<br/>apart"]
    n0 -->|"9–26"| n1
    n0 -->|"27 or older"| n2
    n1 -->|"Yes"| n3
    n1 -->|"No"| n4
    n2 -->|"Yes"| n1
    n2 -->|"No"| n5
    n4 -->|"9–20"| n6
    n4 -->|"21 or older"| n7
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
