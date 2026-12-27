---
title: 'Acute lymphoblastic leukaemia in adults'
license: nci-text
diagram:
  summary: 'Two phases, with the brain protected throughout.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Acute lymphoblastic leukaemia' }]
  specialties: [Oncology, Haematology]
  systems: [Blood]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-adult-all/a]
    ph: [nci-adult-all/a]
    imat: [nci-adult-all/b]
    chemo: [nci-adult-all/b]
    cns: [nci-adult-all/c]
    rem: none
    cons: [nci-adult-all/d]
    rel: [nci-adult-all/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Acute lymphoblastic leukaemia in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Acute lymphoblastic leukaemia:<br/>marrow, genes, spinal fluid"] --> ph{"Philadelphia<br/>chromosome?"}
  ph -->|yes| imat["Chemotherapy with a<br/>targeted tablet"]
  ph -->|no| chemo["Combination<br/>chemotherapy"]
  imat --> cns["Protect the brain and spinal<br/>cord in every phase"]
  chemo --> cns
  cns --> rem{"In<br/>remission?"}
  rem -->|yes| cons["More chemotherapy, targeted tablet<br/>or stem cell transplant"]
  rem -->|no, or it returns| rel["Antibody medicine, CAR T cells<br/>or a targeted tablet, then transplant"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Fever during treatment is an emergency: see [fever with few white cells](../febrile-neutropenia/) (general knowledge).
