---
title: "Reviewing protection after yellow fever vaccine"
license: ogl-canada
diagram:
  summary: "Identify travellers and workers for whom a previous dose may warrant antibody assessment."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Yellow fever"}]
  specialties: ["Travel medicine", "Public health"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-4-25/a425yellowfeverresp1"]
    n1: ["cig-4-25/a425yellowfeverresp2"]
    n2: ["cig-4-25/a425yellowfeverresp2"]
    n3: ["cig-4-25/a425yellowfeverresp2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reviewing protection after yellow fever vaccine" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Pregnant or immunocompromised<br/>when vaccinated, including by<br/>medication?"}
    n1["Consider neutralising antibody<br/>testing and specialist advice"]
    n2{"Over 10 years since last dose<br/>with continuing laboratory or<br/>frequent endemic exposure?"}
    n3["Routine serology generally<br/>unnecessary for other<br/>immunocompetent travellers"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n2 -->|"Yes"| n1
    n2 -->|"No"| n3
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
