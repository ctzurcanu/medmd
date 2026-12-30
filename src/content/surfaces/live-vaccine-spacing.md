---
title: "Spacing two live vaccines"
license: ogl-canada
diagram:
  summary: "Distinguish two injected live vaccines from oral and nasal products when scheduling doses."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Immunisation"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-1-10/injected", "cig-1-10/other"]
    n1: ["cig-1-10/injected"]
    n2: ["cig-1-10/other"]
    n3: ["cig-1-10/injected"]
    n4: ["cig-1-10/injected"]
    n5: ["cig-1-10/injected"]
    n6: ["cig-1-10/injected"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Spacing two live vaccines" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Are both live vaccines<br/>injected?"}
    n1{"When are the doses given?"}
    n2["Oral or nasal live vaccines<br/>generally need no extra spacing"]
    n3["Use separate equipment and<br/>different injection sites"]
    n4{"At least 4 weeks apart?"}
    n5["Usual spacing met"]
    n6["Reschedule the second or repeat<br/>it at the proper interval if<br/>already given"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 -->|"Same visit"| n3
    n1 -->|"Different days"| n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Check product-specific exceptions. Separate inactivated oral cholera and live oral typhoid vaccines by at least eight hours.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
