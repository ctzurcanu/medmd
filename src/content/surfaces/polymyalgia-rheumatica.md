---
title: 'Polymyalgia rheumatica'
license: cc-by-nc-4.0
diagram:
  summary: 'Prednisolone, how to taper it, and what to do in a relapse.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Polymyalgia rheumatica' }]
  specialties: [General practice, Rheumatology]
  systems: [Musculoskeletal system]
  stages: [Treatment, Follow-up]
  patients: [Older adults]
  boxes:
    start: [bsr-pmr-2026/pred, bsr-pmr-2026/bone]
    ok: [bsr-pmr-2026/pred]
    risk: none
    slow: [bsr-pmr-2026/tap]
    fast: [bsr-pmr-2026/fast, bsr-pmr-2026/mtx]
    spec: [bsr-pmr-2026/il6]
    rel: none
    back: [bsr-pmr-2026/rel]
    add: [bsr-pmr-2026/mtx, bsr-pmr-2026/il6]
    stop: [bsr-pmr-2026/tap]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Polymyalgia rheumatica' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: hip, label: Hip bone, latin: 'os coxae', select: ['TA98BODY:A02.5.01.001'], view: front }
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
links:
  - { from: 'box:start', to: hip, type: shown-on-body }
  - { from: 'box:start', to: spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Prednisolone 12.5 to 15 mg<br/>a day + bone protection"] --> ok{"Controlled for<br/>2 to 4 weeks?"}
  ok -->|no| spec["Up to 25 mg; otherwise<br/>specialist, consider<br/>IL-6 blocker"]
  ok -->|yes| risk{"High risk of<br/>steroid harm?"}
  risk -->|no| slow["Down 2.5 mg every 2 to 4 weeks to<br/>10 mg, then 1 mg every<br/>4 to 8 weeks"]
  risk -->|yes| fast["Faster taper; consider<br/>methotrexate"]
  slow --> rel{"Relapse?"}
  fast --> rel
  rel -->|yes| back["Last effective dose for<br/>2 to 4 weeks"]
  back --> add["Slower taper; consider<br/>methotrexate"]
  rel -->|no| stop["Taper to stop"]
```

Point at a box to see the recommendation behind it.

Giant cell arteritis can occur together with polymyalgia; it needs urgent care and is not covered here.
