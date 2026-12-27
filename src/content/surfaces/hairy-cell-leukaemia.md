---
title: 'Hairy cell leukaemia'
license: nci-text
diagram:
  summary: 'Watch, then a short treatment.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hairy cell leukaemia' }]
  specialties: [Oncology, Haematology]
  systems: [Blood]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-hairy-cell/a]
    need: [nci-hairy-cell/b]
    wait: [nci-hairy-cell/b]
    clad: [nci-hairy-cell/c]
    back: none
    braf: [nci-hairy-cell/d]
    again: [nci-hairy-cell/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Hairy cell leukaemia' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spleen, label: Spleen, latin: 'splen', select: ['ZA:Spleen'], around: [skeletal, digestive] }
links:
  - { from: 'box:start', to: spleen, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Few blood cells, large spleen,<br/>hairy cells: test BRAF"] --> need{"Symptoms or low<br/>blood counts?"}
  need -->|no| wait["Watch and<br/>check regularly"]
  need -->|yes| clad["Cladribine with or without<br/>rituximab, or pentostatin"]
  wait --> need
  clad --> back{"Not enough, or<br/>it returned?"}
  back -->|BRAF change| braf["BRAF inhibitor, perhaps<br/>with rituximab"]
  back -->|other choices| again["Repeat, ibrutinib, bendamustine<br/>with rituximab"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. What counts as a need for treatment is general knowledge.
