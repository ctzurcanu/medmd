---
title: 'Too many platelets, or a scarred marrow'
license: nci-text
diagram:
  summary: 'Essential thrombocythaemia and myelofibrosis.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Essential thrombocythaemia' }, { name: 'Myelofibrosis' }]
  specialties: [Oncology, Haematology]
  systems: [Blood]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    et: [nci-mpn/a]
    watch: [nci-mpn/a]
    hyd: [nci-mpn/a]
    sym: [nci-mpn/b]
    wait: [nci-mpn/b]
    an: [nci-mpn/c]
    rux: [nci-mpn/d]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Too many platelets, or a scarred marrow' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Which<br/>disease?"} -->|many platelets| et{"Under 60 and<br/>no problems?"}
  et -->|yes| watch["Watchful<br/>waiting"]
  et -->|no| hyd["Hydroxyurea, interferon<br/>or anagrelide"]
  start -->|scarred marrow| sym{"Any<br/>signs?"}
  sym -->|no| wait["Watchful<br/>waiting"]
  sym -->|anaemia| an["Transfusion, growth factors,<br/>prednisone, danazol"]
  sym -->|large spleen, sweats| rux["Ruxolitinib or hydroxyurea;<br/>transplant for some"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. For too many red cells see [polycythaemia vera](../polycythaemia-vera/).
