---
title: 'Treating osteoporosis'
license: cc-by-4.0
diagram:
  summary: 'Which medicine first, and what to give after it.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Osteoporosis' }]
  specialties: [General practice, Rheumatology]
  systems: [Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults, Older people]
  boxes:
    start: [nogg-2024/life]
    vh: [nogg-2024/vhigh]
    ana: [nogg-2024/ana]
    then: [nogg-2024/after]
    hip: [nogg-2024/hip]
    zol: [nogg-2024/hip]
    bis: [nogg-2024/bis]
    young: [nogg-2024/hrt]
    hrt: [nogg-2024/hrt]
    tol: [nogg-2024/bis, nogg-2024/dmab]
    dmab: [nogg-2024/dmab]
    cont: [nogg-2024/bis]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Treating osteoporosis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: femur, label: Thigh bone, latin: 'femur', select: ['TA98BODY:A02.5.04.001'], view: front }
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
links:
  - { from: 'box:start', to: femur, type: shown-on-body }
  - { from: 'box:start', to: spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Treatment is needed"] --> vh{"Very high risk?"}
  vh -->|yes| ana["Consider teriparatide, abaloparatide<br/>or romosozumab first"]
  ana --> then["Then a bone-preserving drug<br/>without delay"]
  vh -->|no| hip{"After a hip<br/>fracture?"}
  hip -->|yes| zol["Zoledronate by<br/>infusion"]
  hip -->|no| young{"Woman of 60 or younger,<br/>low risk of harm?"}
  young -->|yes| hrt["Hormone replacement<br/>is an option"]
  young -->|no| bis["Alendronate, risedronate<br/>or zoledronate"]
  bis --> tol{"Suitable?"}
  tol -->|no| dmab["Denosumab, with a long-term plan:<br/>never stop without a<br/>replacement"]
  tol -->|yes| cont["Continue and review"]
```

Point at a box to see the recommendation behind it.

Romosozumab and abaloparatide are for women after the menopause only.
