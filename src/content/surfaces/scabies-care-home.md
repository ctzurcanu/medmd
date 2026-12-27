---
title: 'Scabies in a care home'
license: ogl-3.0
diagram:
  summary: 'One case or an outbreak: treat everyone at the right time.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Scabies' }]
  specialties: [Dermatology, General practice, Public health]
  systems: [Skin]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Older adults]
  boxes:
    start: [ukhsa-scabies-2026/dx]
    cr: [ukhsa-scabies-2026/cr]
    spec: [ukhsa-scabies-2026/cr]
    tx: [ukhsa-scabies-2026/tx, ukhsa-scabies-2026/case]
    con: [ukhsa-scabies-2026/con]
    laun: [ukhsa-scabies-2026/laun]
    many: [ukhsa-scabies-2026/out]
    out: [ukhsa-scabies-2026/out]
    itch: [ukhsa-scabies-2026/itch]
    re: [ukhsa-scabies-2026/itch]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Scabies in a care home' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Itch or rash: full<br/>skin examination"] --> cr{"Thick crusts?"}
  cr -->|yes| spec["Crusted scabies:<br/>specialist advice"]
  cr -->|no| tx["Skin treatment now,<br/>again after 7 days"]
  spec --> con["Find skin contacts of the past<br/>8 weeks; treat them together"]
  tx --> con
  con --> laun["Hot-wash clothes<br/>and bedding"]
  laun --> many{"2 or more<br/>linked cases?"}
  many -->|yes| out["Outbreak: watch until 12 weeks<br/>without a new case"]
  many -->|no| itch{"Itch after 6 weeks<br/>or new burrows?"}
  out --> itch
  itch -->|yes| re["Check the treatment;<br/>consider repeating it"]
```

Point at a box to see the recommendation behind it.

The treatment of a single person is in [treatment of scabies](../scabies-treatment/).
