---
title: 'Preventing infections with advanced HIV'
license: za-ndoh
diagram:
  summary: 'Tests and medicines by CD4 count.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'HIV infection' }]
  specialties: [Infectious diseases]
  systems: [Immune system, Respiratory system]
  stages: [Prevention]
  patients: [Adults]
  boxes:
    start: [za-hiv/c3]
    cd: [za-hiv/c1, za-hiv/c3]
    crag: [za-hiv/c3]
    pos: [za-hiv/c3]
    lp: [za-hiv/c3]
    ctx: [za-hiv/c1]
    act: [za-hiv/c2]
    treat: [za-hiv/c2]
    tpt: [za-hiv/c2]
    stop: [za-hiv/c1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventing infections with advanced HIV' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["HIV: CD4 count"] --> cd{"Under 200?"}
  cd -->|yes| crag["Cryptococcal antigen<br/>in blood"]
  crag --> pos{"Positive?"}
  pos -->|yes| lp["Lumbar<br/>puncture"]
  pos -->|no| ctx["Co-trimoxazole<br/>daily"]
  lp --> ctx
  ctx --> stop["Stop when CD4<br/>is over 200"]
  ctx --> act{"Active<br/>tuberculosis?"}
  cd -->|no| act
  act -->|yes| treat["Treat it"]
  act -->|no| tpt["Preventive treatment<br/>against tuberculosis"]
```

Point at a box to see the recommendation behind it.

Co-trimoxazole is also given in stage III or IV, whatever the count. See [advanced HIV](../advanced-hiv/).
