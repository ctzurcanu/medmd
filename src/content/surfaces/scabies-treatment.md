---
title: 'Treatment of scabies'
license: cdc-public-domain
diagram:
  summary: 'Cream or tablets, and what to do with crusts.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Scabies' }]
  specialties: [Dermatology, General practice, Paediatrics]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    cr: [cdc-scabies-2023/cr]
    both: [cdc-scabies-2023/cr, cdc-scabies-2023/ker]
    age: [cdc-scabies-2023/inf]
    sul: [cdc-scabies-2023/inf]
    iv: [cdc-scabies-2023/cau]
    per: [cdc-scabies-2023/per]
    either: [cdc-scabies-2023/per, cdc-scabies-2023/iver]
    again: [cdc-scabies-2023/per, cdc-scabies-2023/iver]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Treatment of scabies' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Scabies"] --> cr{"Crusted?"}
  cr -->|yes| both["Ivermectin for 3 to 7 doses,<br/>with permethrin and<br/>softening cream"]
  cr -->|no| age{"Under<br/>2 months?"}
  age -->|yes| sul["Sulphur ointment"]
  age -->|no| iv{"Under 15 kg<br/>or pregnant?"}
  iv -->|yes| per["Permethrin 5%, on the skin<br/>8–14 hours"]
  iv -->|no| either["Permethrin 5%, or<br/>ivermectin"]
  per --> again["Repeat after<br/>7 days or so"]
  either --> again
```

Point at a box to see the recommendation behind it.

Everyone with skin contact should be treated at the same time; see [scabies in a care home](../scabies-care-home/).
