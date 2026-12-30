---
title: "Live chikungunya vaccine before travel"
license: ogl-canada
diagram:
  summary: "Consider age, outbreak exposure and risks of serious adverse events for an adult traveller."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chikungunya"}]
  specialties: ["Travel medicine", "Public health"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["cig-4-chik/a4chikchikungunyalive1"]
    n1: ["cig-4-chik/a4chikchikungunyalive2"]
    n2: ["cig-4-chik/a4chikchikungunyalive2"]
    n3: ["cig-4-chik/a4chikchikungunyalive2"]
    n4: ["cig-4-chik/a4chikchikungunyalive2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Live chikungunya vaccine before travel" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Adult considering the live<br/>vaccine. Age 65 or older?"}
    n1["Vaccine not recommended. Avoid<br/>outbreak travel and seek advice<br/>if unavoidable"]
    n2{"High exposure risk from an<br/>outbreak or sustained travel?"}
    n3["Discuss risks of disease and<br/>vaccine harm. Consider only<br/>after individual assessment"]
    n4["Generally avoid this vaccine"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Applies only to the live attenuated product. Confirm current Canadian safety notices and contraindications before any decision.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
