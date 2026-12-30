---
title: "Acute illness at a vaccination visit"
license: ogl-canada
diagram:
  summary: "Separate mild intercurrent illness from a time-sensitive decision in someone more seriously unwell."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Immunisation"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-2-3/mild", "cig-2-3/ill"]
    n1: ["cig-2-3/mild"]
    n2: ["cig-2-3/ill", "cig-2-3/gut"]
    n3: ["cig-2-3/gut"]
    n4: ["cig-2-3/ill"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Acute illness at a vaccination visit" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"How severe is the current<br/>illness?"}
    n1["Check usual precautions. Mild<br/>illness alone need not delay<br/>vaccination"]
    n2{"Gastroenteritis with a planned<br/>oral vaccine?"}
    n3["Defer oral travel vaccines<br/>until well. Check the<br/>first-dose age limit for<br/>rotavirus"]
    n4["Review urgency and potential<br/>adverse effects. Seek expert<br/>advice if severely ill"]
    n0 -->|"Mild"| n1
    n0 -->|"Moderate or severe"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
