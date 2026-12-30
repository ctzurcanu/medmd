---
title: "Discussing a vaccination concern"
license: ogl-canada
diagram:
  summary: "Tailor the explanation to the patient or parent and compare the risks of vaccination and disease."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Vaccine hesitancy"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-1-5/a15vaccinecounsell1"]
    n1: ["cig-1-5/a15vaccinecounsell2"]
    n2: ["cig-1-5/a15vaccinecounsell2"]
    n3: ["cig-1-5/a15vaccinecounsell2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Discussing a vaccination concern" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Ask which information would<br/>help with the decision"}
    n1["Distinguish established adverse<br/>effects from theoretical<br/>concerns"]
    n2["Discuss personal risk if<br/>unprotected"]
    n3["Compare benefits and harms and<br/>discuss a recommendation<br/>together"]
    n0 -->|"Safety concern"| n1
    n0 -->|"Unsure about need"| n2
    n1 --> n3
    n2 --> n3
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
