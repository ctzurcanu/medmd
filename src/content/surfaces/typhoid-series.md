---
title: "Completing oral typhoid vaccination"
license: ogl-canada
diagram:
  summary: "Check completion before travel and assess a prolonged interruption of an oral vaccine course."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Typhoid fever"}]
  specialties: ["Travel medicine", "Public health"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-4-23/a423typhoidseries1"]
    n1: ["cig-4-23/a423typhoidseries2"]
    n2: ["cig-4-23/a423typhoidseries2"]
    n3: ["cig-4-23/a423typhoidseries2"]
    n4: ["cig-4-23/a423typhoidseries2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Completing oral typhoid vaccination" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Eligible traveller aged 5 or<br/>older. Check interactions<br/>before the oral course"]
    n1{"Gap of over a week between<br/>capsules?"}
    n2["Review whether to repeat the<br/>full course"]
    n3["Complete all four capsules on<br/>the alternate-day schedule"]
    n4["Confirm completion at least 7<br/>days before potential exposure"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 --> n4
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
