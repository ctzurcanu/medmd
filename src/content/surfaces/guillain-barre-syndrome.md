---
title: 'Guillain-Barré syndrome'
license: cc-by-4.0
diagram:
  summary: 'Watching the breathing, immunoglobulin or plasma exchange, and later setbacks.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Guillain-Barré syndrome' }]
  specialties: [Neurology, Intensive care]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [dgn-neuropathies-2026/hosp, dgn-neuropathies-2026/care]
    breath: [dgn-neuropathies-2026/tube]
    icu: [dgn-neuropathies-2026/tube]
    walk: none
    mild: [dgn-neuropathies-2026/mild]
    treat: [dgn-neuropathies-2026/treat, dgn-neuropathies-2026/dose, dgn-neuropathies-2026/nost]
    course: none
    rehab: [dgn-neuropathies-2026/care]
    again: [dgn-neuropathies-2026/fluct, dgn-neuropathies-2026/cidp]
    no: [dgn-neuropathies-2026/norep]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Guillain-Barré syndrome' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
links:
  - { from: 'box:breath', to: lungs, type: shown-on-body }
  - { from: 'box:start', to: spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Guillain-Barré syndrome:<br/>hospital, vital capacity<br/>every 4 to 8 hours"] --> breath{"Breathing or<br/>swallowing failing?"}
  breath -->|yes| icu["Intensive care;<br/>intubate in time"]
  breath -->|no| walk{"Walks unaided<br/>and stable?"}
  walk -->|yes| mild["Watch; treatment may<br/>not be needed"]
  walk -->|no| treat["Immunoglobulin or plasma<br/>exchange within 4 weeks.<br/>No steroids"]
  icu --> treat
  treat --> course{"Then?"}
  course -->|improves| rehab["Rehabilitation"]
  course -->|improves, then worse| again["Treat again; consider CIDP<br/>if beyond 8 weeks"]
  course -->|keeps getting worse| no["Do not repeat<br/>immunoglobulin"]
```

Point at a box to see the recommendation behind it.

Moderately severe means, for example, not able to walk 5 metres alone, fast progression, or trouble with breathing or swallowing.
