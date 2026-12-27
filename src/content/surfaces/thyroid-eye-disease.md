---
title: 'Thyroid eye disease'
license: cc-by-4.0
diagram:
  summary: 'How severe, how active, and what to do.'
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Graves orbitopathy' }]
  specialties: [Endocrinology, Ophthalmology]
  systems: [Endocrine system, Sense organs]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [ted-2022/all]
    si: [ted-2022/sight]
    urg: [ted-2022/sight]
    sev: [ted-2022/mild, ted-2022/iv]
    mi: [ted-2022/mild]
    ma: [ted-2022/iv, ted-2022/tep, ted-2022/rt]
    iv: [ted-2022/iv]
    te: [ted-2022/tep]
    po: [ted-2022/poor]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Thyroid eye disease' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Graves disease with sore, bulging eyes:<br/>drops, stop smoking"] --> si{"Vision worse or<br/>cornea damaged?"}
  si -->|yes| urg["Eye specialist now"]
  si -->|no| sev{"Severity?"}
  sev -->|mild| mi["Watch; selenium<br/>for 6 months"]
  sev -->|moderate to severe| ma{"Main problem?"}
  ma -->|inflammation| iv["Methylprednisolone by vein<br/>for 12 weeks"]
  ma -->|bulging or<br/>double vision| te["Teprotumumab, or<br/>radiotherapy"]
  iv --> po["Poor answer at 6 weeks:<br/>change treatment"]
```

Point at a box to see the recommendation behind it.

See [overactive thyroid](../overactive-thyroid/).
