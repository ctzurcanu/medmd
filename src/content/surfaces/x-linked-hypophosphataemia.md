---
title: 'Rickets that vitamin D does not heal'
license: cc-by-4.0
diagram:
  summary: 'Low phosphate in the family: X-linked hypophosphataemia.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Familial hypophosphatemic rickets' }]
  specialties: [Endocrinology, Paediatrics]
  systems: [Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adults]
  boxes:
    start: [apac-xlh-2023/sus]
    lab: none
    oth: none
    gen: [apac-xlh-2023/gen]
    avail: [apac-xlh-2023/buro, apac-xlh-2023/conv]
    bur: [apac-xlh-2023/buro, apac-xlh-2023/never]
    conv: [apac-xlh-2023/conv]
    mon: [apac-xlh-2023/mon, apac-xlh-2023/ear, apac-xlh-2023/team]
    adult: [apac-xlh-2023/conv]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Rickets that vitamin D does not heal' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: femur, label: Thigh bone, latin: 'femur', select: ['TA98BODY:A02.5.04.001'], view: front }
links:
  - { from: 'box:start', to: femur, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Bow legs, small, tooth abscesses; rickets<br/>not healed after 3 months of vitamin D"] --> lab{"Phosphate low, and<br/>lost in the urine?"}
  lab -->|no| oth["Other rickets"]
  lab -->|yes| gen["PHEX gene test; test the<br/>children of the family early"]
  gen --> avail{"Burosumab<br/>available?"}
  avail -->|yes| bur["Injection every 2 weeks; phosphate<br/>tablets stopped before"]
  avail -->|no| conv["Phosphate 4–6 times a day<br/>and active vitamin D"]
  bur --> mon["Every 3 months: growth, legs, blood;<br/>kidneys, teeth, hearing"]
  conv --> mon
  mon --> adult["Adults: treat when there is bone pain,<br/>fractures or surgery planned"]
```

Point at a box to see the recommendation behind it.

First signs, the urine test and kidney checks are partly general knowledge. See [rickets](../rickets/).
