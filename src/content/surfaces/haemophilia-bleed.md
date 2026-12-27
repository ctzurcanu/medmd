---
title: 'Bleeding in haemophilia'
license: za-ndoh
diagram:
  summary: 'Factor first, tests later.'
  topic: Blood
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Haemophilia' }]
  specialties: [Haematology, Emergency medicine]
  systems: [Blood, Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-blood/h1]
    w: [za-blood/h2, za-blood/h3]
    muc: [za-blood/h3]
    jo: [za-blood/h1, za-blood/h2]
    big: [za-blood/h2]
    av: [za-blood/h4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bleeding in haemophilia' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Haemophilia and bleeding<br/>or a head injury"] --> w{"Where?"}
  w -->|mouth or nose| muc["Tranexamic acid"]
  w -->|joint or muscle| jo["Factor now; ice, rest,<br/>splint, no needle"]
  w -->|head, belly or neck| big["Large dose of factor now;<br/>hospital, scan"]
  muc --> av["No ibuprofen or aspirin, no<br/>injections into muscle"]
  jo --> av
  big --> av
```

Point at a box to see the recommendation behind it.

People with inhibitors need other products: call the haemophilia centre.
