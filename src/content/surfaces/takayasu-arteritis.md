---
title: 'Takayasu arteritis'
license: cc-by-4.0
diagram:
  summary: 'Inflammation of large arteries in young people.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Takayasu arteritis' }]
  specialties: [Rheumatology, Vascular surgery]
  systems: [Cardiovascular system, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [cn-tak-2023/dx]
    img: [cn-tak-2023/img]
    act: none
    gc: [cn-tak-2023/gc, cn-tak-2023/comb, cn-tak-2023/asp]
    quiet: [cn-tak-2023/fu]
    tap: [cn-tak-2023/tap]
    rel: [cn-tak-2023/rel]
    narrow: none
    preg: [cn-tak-2023/preg]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Takayasu arteritis' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Under 40: no pulse in an arm, pressure differs<br/>left and right, fever, tired"] --> img["CRP; CT or MR angiography<br/>of all large arteries"]
  img --> act{"Active<br/>inflammation?"}
  act -->|yes| gc["Prednisone 40–60 mg and<br/>a steroid-sparing medicine"]
  act -->|no| quiet["Watch: visits<br/>and pictures"]
  gc --> tap["Lower: 15–20 mg by 3 months,<br/>10 mg or less after a year"]
  tap -->|returns| rel["More steroid, change<br/>the other medicine"]
  tap --> narrow["Severe narrowing: stent or bypass,<br/>best when quiet"]
  quiet --> narrow
  narrow --> preg["Pregnancy after 6<br/>quiet months"]
```

Point at a box to see the recommendation behind it.

First signs and the box on narrowing are general knowledge. Measure pressure in the arm or leg with the best pulse.
