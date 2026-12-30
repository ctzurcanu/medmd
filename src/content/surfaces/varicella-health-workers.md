---
title: "Evidence of varicella immunity at work"
license: ogl-canada
diagram:
  summary: "Check whether disease history is reliable for a health worker or documented vaccination is needed."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Varicella"}]
  specialties: ["Occupational medicine", "Infection control"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["cig-3-11/a311varicellahealth1"]
    n1: ["cig-3-11/a311varicellahealth2"]
    n2: ["cig-3-11/a311varicellahealth2"]
    n3: ["cig-3-11/a311varicellahealth2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Evidence of varicella immunity at work" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Two documented doses or<br/>laboratory evidence?"}
    n1["Record immunity"]
    n2{"Reliable pre-programme history<br/>in a Canadian health worker or<br/>other accepted evidence?"}
    n3["Check live-vaccine eligibility<br/>and complete two single-antigen<br/>doses"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n1
    n2 -->|"Uncertain"| n3
```

Applies to pre-employment or routine review. Check any recent exposure immediately through occupational health.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
