---
title: 'Antibiotics: from drip to tablets'
license: ogl-3.0
diagram:
  summary: 'The checks before changing from vein to mouth.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Bacterial infection' }]
  specialties: [Infectious diseases, Internal medicine]
  systems: [Immune system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [ukhsa-ivos-2023/re]
    spec: [ukhsa-ivos-2023/spec]
    adv: [ukhsa-ivos-2023/spec]
    gut: [ukhsa-ivos-2023/gut]
    better: [ukhsa-ivos-2023/better, ukhsa-ivos-2023/mark]
    sw: [ukhsa-ivos-2023/sw]
    wait: [ukhsa-ivos-2023/re]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Antibiotics: from drip to tablets' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["On antibiotics by vein:<br/>check within 48 hours,<br/>then daily"] --> spec{"Bloodstream, heart valve, brain,<br/>bone, or undrained pus?"}
  spec -->|yes| adv["Documented plan or<br/>specialist advice"]
  spec -->|no| gut{"Can swallow and<br/>absorb tablets?"}
  gut -->|yes| better{"Improving, 36–38 °C<br/>for 24 hours?"}
  gut -->|no| wait["Check again<br/>in 24 hours"]
  better -->|yes| sw["Switch to a suitable<br/>drug by mouth"]
  better -->|no| wait
  wait --> gut
```

Point at a box to see the recommendation behind it.

If only the temperature or blood markers have not settled, a switch may still be considered.
