---
title: 'Hair loss in patches (alopecia areata)'
license: cc-by-nc-4.0
diagram:
  summary: 'What to do when it is severe.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Alopecia areata' }]
  specialties: [Dermatology]
  systems: [Skin, Immune system]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    sev: none
    loc: none
    age: [khrs-aa-2023/ster, khrs-aa-2023/ch]
    ad: [khrs-aa-2023/ster, khrs-aa-2023/cyc, khrs-aa-2023/jak]
    chi: [khrs-aa-2023/ch]
    rel: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Hair loss in patches (alopecia areata)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: skull, label: Skull, latin: 'cranium', select: ['ZA:collection:Cranium'] }
links:
  - { from: 'box:start', to: skull, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Smooth round patches<br/>without hair"] --> sev{"Half of the scalp<br/>or more?"}
  sev -->|no| loc["Steroid injection or cream;<br/>often grows back"]
  sev -->|yes| age{"Child?"}
  age -->|no| ad["JAK inhibitor, corticosteroid<br/>tablets or ciclosporin"]
  age -->|yes| chi["Specialist; corticosteroid<br/>only with care"]
  ad --> rel["Hair loss often returns<br/>after stopping"]
```

Point at a box to see the recommendation behind it.

The first steps for small patches are general knowledge, not taken from the part that was read.
