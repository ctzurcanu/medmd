---
title: 'Tularaemia (rabbit fever)'
license: cdc-public-domain
diagram:
  summary: 'Drug and length by severity.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Tularaemia' }]
  specialties: [Infectious diseases]
  systems: [Immune system, Skin]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    sev: [cdc-tularaemia-2026/sev]
    gen: [cdc-tularaemia-2026/sev, cdc-tularaemia-2026/gen]
    late: [cdc-tularaemia-2026/dox]
    fq: [cdc-tularaemia-2026/std, cdc-tularaemia-2026/kid]
    or: [cdc-tularaemia-2026/std, cdc-tularaemia-2026/dox, cdc-tularaemia-2026/kid]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Tularaemia (rabbit fever)' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Tularaemia"] --> sev{"Severe?"}
  sev -->|yes| gen["Gentamicin 10 days, with or without<br/>a second drug"]
  sev -->|no| late{"Ill for over<br/>2 weeks?"}
  late -->|yes| fq["Ciprofloxacin or levofloxacin<br/>for 10 days"]
  late -->|no| or["The same, or doxycycline<br/>for 14–21 days"]
```

Point at a box to see the recommendation behind it.

Children get the same drugs by weight.
