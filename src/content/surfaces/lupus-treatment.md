---
title: 'Treating lupus'
license: cc-by-nc-4.0
diagram:
  summary: 'Hydroxychloroquine for all, then by severity.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Systemic lupus erythematosus' }]
  specialties: [Rheumatology]
  systems: [Immune system, Skin]
  stages: [Treatment, Follow-up]
  patients: [Adults, Children]
  boxes:
    start: [bsr-sle-2026/hcq, bsr-sle-2026/sun]
    sev: none
    mild: [bsr-sle-2026/mild, bsr-sle-2026/gc]
    mod: [bsr-sle-2026/mod, bsr-sle-2026/gc]
    high: [bsr-sle-2026/sev]
    bio: [bsr-sle-2026/bio]
    kid: [bsr-sle-2026/joint, bsr-sle-2026/bx]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Treating lupus' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:high', to: heart, type: shown-on-body }
  - { from: 'box:kid', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Hydroxychloroquine, sun protection,<br/>no smoking, vitamin D"] --> sev{"Disease activity?"}
  sev -->|mild, not settled| mild["Methotrexate, mepacrine<br/>or azathioprine"]
  sev -->|moderate| mod["Early immunosuppression<br/>+ short steroid bridge"]
  sev -->|organ or life at risk| high["High-dose steroid +<br/>cyclophosphamide or rituximab"]
  sev -->|kidneys| kid["Lupus nephritis:<br/>separate diagram"]
  mod -->|not enough| bio["Belimumab, anifrolumab or<br/>rituximab, specialised centre"]
```

Point at a box to see the recommendation behind it.

Long-term steroids are avoided, or kept to 5 mg prednisolone a day or less. See [lupus nephritis](../lupus-nephritis/).
