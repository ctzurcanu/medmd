---
title: 'Behçet disease'
license: cc-by-4.0
diagram:
  summary: 'Mouth ulcers that come back, and more.'
  topic: "Bones, joints and pain"
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Behcet syndrome' }]
  specialties: [Rheumatology, Dermatology]
  systems: [Immune system, Skin]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    dang: [fr-behcet-2021/eye, fr-behcet-2021/neuro, fr-behcet-2021/clot]
    eye: [fr-behcet-2021/eye]
    ner: [fr-behcet-2021/neuro]
    clot: [fr-behcet-2021/clot]
    col: [fr-behcet-2021/col, fr-behcet-2021/preg]
    ok: [fr-behcet-2021/col]
    more: [fr-behcet-2021/col2]
    go: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Behçet disease' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Mouth ulcers 3 times a year, genital ulcers,<br/>red lumps on the legs"] --> dang{"Red or blurred eye, headache,<br/>weakness, swollen leg, coughing blood?"}
  dang -->|eye| eye["Eye doctor today: steroid and<br/>azathioprine or anti-TNF"]
  dang -->|"head or nerves"| ner["MRI with veins today;<br/>high-dose steroid"]
  dang -->|"clot or vessel"| clot["Hospital: steroid and immune medicine;<br/>look for aneurysms"]
  dang -->|no| col["Colchicine; steroid cream<br/>for ulcers"]
  col --> ok{"Better after<br/>3–6 months?"}
  ok -->|yes| go["Go on, eyes checked<br/>regularly"]
  ok -->|no| more["Apremilast, azathioprine<br/>or anti-TNF"]
```

Point at a box to see the recommendation behind it.

First signs, steroid cream, aneurysms and steroid for nerves are general knowledge.
