---
title: 'Sepsis and septic shock in adults'
license: cc-by-4.0
diagram:
  summary: 'Antimicrobials, fluids, vasopressors and steroids in the first hours, and stepping down afterwards.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Sepsis' }, { name: 'Septic shock' }]
  specialties: [Intensive care, Emergency medicine, Infectious diseases]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    ab: [jsscg-2024/ab, jsscg-2024/gram]
    low: [jsscg-2024/early, jsscg-2024/map]
    fluid: [jsscg-2024/cryst, jsscg-2024/coll]
    vaso: [jsscg-2024/early, jsscg-2024/norad]
    ok: [jsscg-2024/map]
    ster: [jsscg-2024/steroid]
    more: [jsscg-2024/alb, jsscg-2024/hb]
    step: [jsscg-2024/restr]
    narrow: [jsscg-2024/deesc]
    stop: [jsscg-2024/short, jsscg-2024/pct]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sepsis and septic shock in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Sepsis diagnosed"] --> ab["Antimicrobials as soon as<br/>possible, guided by Gram stain"]
  ab --> low{"Low blood<br/>pressure?"}
  low -->|no| fluid["Balanced crystalloid,<br/>no synthetic colloids"]
  low -->|yes| vaso["Crystalloid and early<br/>noradrenaline, then vasopressin"]
  vaso --> ok{"Mean pressure<br/>65 mmHg reached?"}
  ok -->|no| ster["Low-dose<br/>hydrocortisone"]
  ster --> more["Albumin if much fluid is needed;<br/>transfuse at 7 g/dl"]
  more --> step
  ok -->|yes| step["Stable: restrict fluids,<br/>watch perfusion"]
  fluid --> step
  step --> narrow["Narrow antimicrobials<br/>to the cultures"]
  narrow --> stop["Stop within 7 days;<br/>procalcitonin can guide"]
```

Point at a box to see the recommendation behind it.

Other guidelines give a target time of 1 hour for the antimicrobials. This one asks for them as soon as possible but suggests against that target.
