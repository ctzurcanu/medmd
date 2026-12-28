---
title: 'Adult-onset Still disease'
license: cc-by-4.0
diagram:
  summary: 'Daily fever, rash, sore joints.'
  topic: "Bones, joints and pain"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Still''s disease, adult-onset' }]
  specialties: [Rheumatology]
  systems: [Immune system, Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    excl: none
    test: [aosd-2023/mark, aosd-2023/trial]
    life: [aosd-2023/life]
    icu: [aosd-2023/life]
    kind: [aosd-2023/il1, aosd-2023/il6]
    sys: [aosd-2023/il1, aosd-2023/gc]
    joint: [aosd-2023/il6, aosd-2023/tnf]
    tap: [aosd-2023/gc]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Adult-onset Still disease' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["High fever every evening, salmon rash,<br/>joint pain, sore throat"] --> excl["Exclude infection, lymphoma,<br/>other rheumatic disease"]
  excl --> test["Ferritin very high, white cells high;<br/>sIL-2R or IL-18 before steroid"]
  test --> life{"Falling blood cells, liver failure,<br/>heart or lungs affected?"}
  life -->|yes| icu["At once: high-dose steroid<br/>with IL-1 blocker"]
  life -->|no| kind{"What is<br/>worst?"}
  kind -->|"fever, rash"| sys["IL-1 blocker early;<br/>steroid for a short time"]
  kind -->|joints| joint["IL-6 blocker, methotrexate;<br/>TNF blocker for some"]
  icu --> tap["Quiet for months: lower steroid<br/>first, then the rest"]
  sys --> tap
  joint --> tap
```

Point at a box to see the recommendation behind it.

Signs, exclusion, ferritin and the order of lowering are partly general knowledge.
