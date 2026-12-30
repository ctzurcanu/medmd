---
title: "Following up missed vaccine visits"
license: ogl-canada
diagram:
  summary: "Select a reminder or recall and identify families who need closer follow-up."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Immunisation"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-1-4/a14vaccinefollowup1"]
    n1: ["cig-1-4/a14vaccinefollowup2"]
    n2: ["cig-1-4/a14vaccinefollowup2"]
    n3: ["cig-1-4/a14vaccinefollowup2"]
    n4: ["cig-1-4/a14vaccinefollowup2"]
    n5: ["cig-1-4/a14vaccinefollowup2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Following up missed vaccine visits" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Review the vaccination record.<br/>Is a dose overdue?"}
    n1["Recall for catch-up"]
    n2["Send a reminder for the<br/>upcoming visit"]
    n3{"Late start or risk of missing<br/>further appointments?"}
    n4["Arrange closer follow-up and<br/>check completion"]
    n5["Maintain routine tracking"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 --> n3
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
