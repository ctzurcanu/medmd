---
title: 'Brucellosis'
license: za-ndoh
diagram:
  summary: 'Two antibiotics for weeks.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Brucellosis' }]
  specialties: [Infectious diseases]
  systems: [Immune system, Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-inf/b1]
    deep: [za-inf/b1]
    gen: [za-inf/b1]
    tb: [za-inf/b2]
    rif: [za-inf/b1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Brucellosis' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Brucellosis<br/>confirmed"] --> deep{"Bones, joints or<br/>heart involved?"}
  deep -->|yes| gen["Doxycycline 6 weeks,<br/>gentamicin 3 weeks"]
  deep -->|no| tb{"Tuberculosis<br/>excluded?"}
  tb -->|no| gen
  tb -->|yes| rif["Either: the same, or doxycycline<br/>with rifampicin 6 weeks"]
```

Point at a box to see the recommendation behind it.

Rifampicin also acts on tuberculosis and could mask it or cause resistance (general knowledge). The disease must be reported in South Africa.
