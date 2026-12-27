---
title: 'Axial spondyloarthritis: advanced treatment'
license: cc-by-4.0
diagram:
  summary: 'Choosing between TNF, IL-17 and JAK inhibitors.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Axial spondyloarthritis' }, { name: 'Ankylosing spondylitis' }]
  specialties: [Rheumatology]
  systems: [Musculoskeletal system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [bsr-axspa-2025/adv]
    also: none
    any: [bsr-axspa-2025/adv]
    uv: [bsr-axspa-2025/uv]
    pso: [bsr-axspa-2025/pso]
    ibd: [bsr-axspa-2025/ibd, bsr-axspa-2025/gut]
    rev: [bsr-axspa-2025/rev]
    cont: [bsr-axspa-2025/rev]
    chk: [bsr-axspa-2025/chk]
    alt: [bsr-axspa-2025/alt]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Axial spondyloarthritis: advanced treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
      - { id: sacrum, label: Sacrum, latin: 'os sacrum', select: ['ZA:Sacrum'], view: back }
links:
  - { from: 'box:start', to: spine, type: shown-on-body }
  - { from: 'box:start', to: sacrum, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Active despite exercise<br/>and conventional treatment"] --> also{"Another condition<br/>as well?"}
  also -->|none| any["TNF, IL-17 or<br/>JAK inhibitor"]
  also -->|recurrent uveitis| uv["Monoclonal<br/>TNF inhibitor"]
  also -->|extensive psoriasis| pso["IL-17 or monoclonal<br/>TNF inhibitor"]
  also -->|bowel disease| ibd["Monoclonal TNF or JAK<br/>inhibitor, not IL-17"]
  any --> rev{"Better at 3 to<br/>4 months?"}
  uv --> rev
  pso --> rev
  ibd --> rev
  rev -->|yes| cont["Continue; review every<br/>6 to 12 months"]
  rev -->|no| chk["Check the diagnosis<br/>and inflammation"]
  chk --> alt["Then an<br/>alternative"]
```

Point at a box to see the recommendation behind it.

The guideline does not cover the safety of these medicines, their use in pregnancy, or conventional treatment.
