---
title: 'Psoriatic arthritis'
license: cc-by-nc-4.0
diagram:
  summary: 'Treatment by the part of the body that is affected.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Psoriatic arthritis' }]
  specialties: [Rheumatology]
  systems: [Musculoskeletal system, Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [eular-psa-2023/tgt]
    which: none
    per: [eular-psa-2023/cs]
    ent: [eular-psa-2023/ns]
    ax: [eular-psa-2023/ns]
    bio: [eular-psa-2023/bio, eular-psa-2023/pde]
    entb: [eular-psa-2023/enth]
    axb: [eular-psa-2023/ax]
    rev: [eular-psa-2023/tgt, eular-psa-2023/sw]
    go: [eular-psa-2023/tap]
    sw: [eular-psa-2023/sw]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Psoriatic arthritis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
      - { id: hip, label: Hip bone, latin: 'os coxae', select: ['TA98BODY:A02.5.01.001'], view: front }
links:
  - { from: 'box:ax', to: spine, type: shown-on-body }
  - { from: 'box:ent', to: hip, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Active psoriatic arthritis:<br/>aim for remission"] --> which{"Mainly where?"}
  which -->|joints| per["Methotrexate or another<br/>conventional DMARD"]
  which -->|tendon insertions| ent["NSAID or<br/>local injection"]
  which -->|spine| ax["NSAID"]
  per -->|not enough| bio["Biological DMARD"]
  ent -->|not enough| entb["Consider a<br/>biological DMARD"]
  ax -->|not enough| axb["IL-17, TNF or<br/>JAK inhibitor"]
  bio --> rev{"Target<br/>reached?"}
  entb --> rev
  axb --> rev
  rev -->|yes| go["Continue; tapering<br/>may be considered"]
  rev -->|no| sw["Switch to another<br/>drug"]
```

Point at a box to see the recommendation behind it.

With only a few joints affected, a conventional DMARD is considered when there are signs of a poor outlook, such as joint damage, raised inflammation markers, dactylitis or nail disease.
