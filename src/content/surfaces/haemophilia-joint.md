---
title: 'Haemophilia: a bleeding or swollen joint'
license: cc-by-nc-4.0
diagram:
  summary: 'Factor first, then look with ultrasound.'
  topic: Blood
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Haemophilia' }]
  specialties: [Haematology, Rheumatology]
  systems: [Blood, Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    fac: none
    us: [aice-joint-2022/us, aice-joint-2022/not]
    syn: [aice-joint-2022/us]
    phys: [aice-joint-2022/phys]
    on: [aice-joint-2022/pro]
    pro: [aice-joint-2022/pro]
    more: [aice-joint-2022/more]
    chk: [aice-joint-2022/each]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Haemophilia: a bleeding or swollen joint' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Joint warm, tingling,<br/>swollen or stiff"] --> fac["Factor at once;<br/>rest, cold"]
  fac --> us["Ultrasound: blood or<br/>thick lining?"]
  us --> syn{"Inflamed<br/>lining?"}
  syn -->|no| phys["Physiotherapy after<br/>factor"]
  syn -->|yes| on{"Already on regular<br/>prevention?"}
  on -->|no| pro["Begin regular<br/>prevention"]
  on -->|yes| more["Change dose<br/>or medicine"]
  pro --> phys
  more --> phys
  phys --> chk["Look at the joints<br/>at every visit"]
```

Point at a box to see the recommendation behind it.

Factor first is general knowledge. For other bleeds see [haemophilia bleeds](../haemophilia-bleed/).
