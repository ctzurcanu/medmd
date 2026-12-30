---
title: "Urgent vaccine assessment after possible Ebola exposure"
license: ogl-canada
diagram:
  summary: "Identify when to contact Canadian public health services for post-exposure vaccination assessment."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Ebola virus disease"}]
  specialties: ["Infectious diseases", "Public health"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["cig-4-ebola/a4ebolaebolavaccineass1"]
    n1: ["cig-4-ebola/a4ebolaebolavaccineass2"]
    n2: ["cig-4-ebola/a4ebolaebolavaccineass2"]
    n3: ["cig-4-ebola/a4ebolaebolavaccineass2"]
    n4: ["cig-4-ebola/a4ebolaebolavaccineass2"]
    n5: ["cig-4-ebola/a4ebolaebolavaccineass2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Urgent vaccine assessment after possible Ebola exposure" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Urgently alert public health<br/>and the specialist team.<br/>Symptoms present?"}
    n1["Use emergency infection control<br/>and assessment protocols"]
    n2{"Exposure confirmed by public<br/>health in an unvaccinated<br/>adult?"}
    n3{"Pregnancy or immune compromise?"}
    n4["Obtain individual specialist<br/>guidance immediately"]
    n5["Arrange prompt post-exposure<br/>vaccination through public<br/>health"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"Uncertain or prior vaccine"| n4
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

For Canadian services assessing occupational exposure to Zaire ebolavirus. This is distinct from routine travel vaccination.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
