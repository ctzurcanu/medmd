---
title: 'Pneumocystis pneumonia with HIV'
license: za-ndoh
diagram:
  summary: 'Treatment, and when to add steroids.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Pneumocystis pneumonia' }]
  specialties: [Infectious diseases, Pulmonology]
  systems: [Respiratory system, Immune system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-hiv/p1]
    ox: [za-hiv/p2]
    ster: [za-hiv/p2]
    ctx: [za-hiv/p1]
    tol: [za-hiv/p3]
    alt: [za-hiv/p3]
    sec: [za-hiv/p4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pneumocystis pneumonia with HIV' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pneumocystis<br/>pneumonia"] --> ox{"Low oxygen?"}
  ox -->|yes| ster["Oxygen and<br/>prednisone"]
  ox -->|no| ctx["Co-trimoxazole<br/>for 21 days"]
  ster --> ctx
  ctx --> tol{"Tolerated?"}
  tol -->|yes| sec["Then a daily dose until<br/>CD4 is over 200"]
  tol -->|no| alt["Desensitise, or clindamycin<br/>with primaquine"]
  alt --> sec
```

Point at a box to see the recommendation behind it.

Test for G6PD deficiency before primaquine or dapsone.
