---
title: 'Pneumonia after a stroke'
license: cc-by-nc-4.0
diagram:
  summary: 'Prevent it without antibiotics, find it early.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Pneumonia' }, { name: 'Stroke' }]
  specialties: [Neurology, Pulmonology]
  systems: [Nervous system, Respiratory system]
  stages: [Prevention, Diagnosis, Treatment]
  patients: [Adults, Older people]
  boxes:
    start: [eso-pneu-2026/swal]
    swal: [eso-pneu-2026/swal]
    tube: [eso-pneu-2026/up]
    eat: [eso-pneu-2026/up]
    prev: [eso-pneu-2026/noab, eso-pneu-2026/up]
    fev: [eso-pneu-2026/dx, eso-pneu-2026/crp]
    on: none
    late: [eso-pneu-2026/late]
    loc: [eso-pneu-2026/soon]
    hos: [eso-pneu-2026/late]
    rev: [eso-pneu-2026/dur]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pneumonia after a stroke' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:fev', to: lungs, type: shown-on-body }
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Stroke: nothing by mouth<br/>until tested"] --> swal{"Swallows<br/>safely?"}
  swal -->|no| tube["Stomach tube; head up<br/>30–45° while feeding"]
  swal -->|yes| eat["Eat sitting<br/>upright"]
  tube --> prev["Turn, sit, get up early, clean mouth;<br/>no preventive antibiotics"]
  eat --> prev
  prev --> fev{"Fever, sputum, fast<br/>breathing, CRP over 30?"}
  fev -->|"no"| on["Go on<br/>watching"]
  fev -->|yes| late{"More than 7 days<br/>in hospital?"}
  late -->|no| loc["X-ray and antibiotic now,<br/>by the local protocol"]
  late -->|yes| hos["Treat as hospital<br/>pneumonia"]
  loc --> rev["Stop after<br/>about 7 days"]
  hos --> rev
```

Point at a box to see the recommendation behind it.

Mouth cleaning is general knowledge here. See also [swallowing after stroke](../swallowing-after-stroke/) and [hospital pneumonia](../hospital-pneumonia/).
