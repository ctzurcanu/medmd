---
title: 'Slow-growing lymphoma'
license: nci-text
diagram:
  summary: 'Follicular lymphoma: treat, or wait safely.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Follicular lymphoma' }]
  specialties: [Oncology, Haematology]
  systems: [Blood, Lymphatic system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    st: [nci-nhl-indolent/a]
    rad: [nci-nhl-indolent/a]
    sym: [nci-nhl-indolent/b]
    wait: [nci-nhl-indolent/b]
    rit: [nci-nhl-indolent/c]
    fast: [nci-nhl-indolent/e]
    agg: [nci-nhl-indolent/e]
    late: [nci-nhl-indolent/d]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Slow-growing lymphoma' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Slow-growing lymph nodes:<br/>biopsy, scan"] --> st{"In one or two<br/>nearby areas?"}
  st -->|yes| rad["Radiation"]
  st -->|no| sym{"Symptoms?"}
  sym -->|no| wait["Watchful<br/>waiting"]
  wait --> sym
  sym -->|yes| rit["Rituximab or obinutuzumab, alone,<br/>with chemotherapy or lenalidomide"]
  rit --> fast{"Returned: now<br/>fast-growing?"}
  fast -->|yes| agg["Treat as fast-<br/>growing lymphoma"]
  fast -->|no| late["Treat again; later CAR T cells,<br/>mosunetuzumab or transplant"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. See [fast-growing lymphoma](../aggressive-lymphoma/).
