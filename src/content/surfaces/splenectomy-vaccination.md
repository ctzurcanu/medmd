---
title: "Vaccine timing around splenectomy"
license: ogl-canada
diagram:
  summary: "Plan vaccination around elective or emergency surgery and early discharge."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Asplenia"}]
  specialties: ["Surgery", "Infectious diseases"]
  systems: ["Immune system", "Lymphatic system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-3-7/a37splenectomyvacc1"]
    n1: ["cig-3-7/a37splenectomyvacc2"]
    n2: ["cig-3-7/a37splenectomyvacc2"]
    n3: ["cig-3-7/a37splenectomyvacc2"]
    n4: ["cig-3-7/a37splenectomyvacc2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Vaccine timing around splenectomy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Review routine, Hib,<br/>pneumococcal and meningococcal<br/>protection. Surgery timing?"}
    n1["Aim to vaccinate at least 2<br/>weeks before surgery"]
    n2{"Early discharge with return<br/>uncertain?"}
    n3["Give required vaccines before<br/>discharge"]
    n4["Aim for vaccination 2 weeks<br/>after surgery"]
    n0 -->|"Planned"| n1
    n0 -->|"Emergency"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
