---
title: "Missing vaccination records"
license: ogl-canada
diagram:
  summary: "Identify acceptable dose evidence and plan catch-up when a reliable record is unavailable."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Immunisation"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-3-3/proof"]
    n1: ["cig-3-3/proof"]
    n2: ["cig-3-3/proof"]
    n3: ["cig-3-3/proof"]
    n4: ["cig-3-3/catch"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Missing vaccination records" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Request prior records. Reliable<br/>dose dates available?"}
    n1["Check which doses count and<br/>plan outstanding vaccines"]
    n2{"Only parental recall of a<br/>recent seasonal flu dose?"}
    n3["Consider accepting recall for<br/>that dose alone"]
    n4["Use the unimmunised schedule<br/>for undocumented protection,<br/>adapted to age and risk"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
```

For records from another country, see [vaccination after moving to Canada](../vaccine-overseas-records/).

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
