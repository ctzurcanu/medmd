---
title: 'Croup'
license: za-ndoh
diagram:
  summary: 'A steroid for all, adrenaline from grade 2.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Croup' }]
  specialties: [Paediatrics, Emergency medicine]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [za-kid-resp/r1]
    ste: [za-kid-resp/r1]
    gr: [za-kid-resp/r2, za-kid-resp/r3, za-kid-resp/r4]
    g1: [za-kid-resp/r1]
    adr: [za-kid-resp/r2]
    hr: [za-kid-resp/r3]
    tube: [za-kid-resp/r3, za-kid-resp/r4]
    ok: [za-kid-resp/r2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Croup' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: trachea, label: Windpipe, latin: 'trachea', select: ['LOCAL:male:trachea'], view: front }
links:
  - { from: 'box:start', to: trachea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Barking cough and noisy<br/>breathing in: keep calm"] --> ste["One dose of<br/>dexamethasone or prednisone"]
  ste --> gr{"Noise also on<br/>breathing out?"}
  gr -->|no| g1["Watch; home<br/>when quiet"]
  gr -->|yes| adr["Nebulised adrenaline,<br/>every 15–30 minutes"]
  adr --> hr{"Better within<br/>1 hour?"}
  hr -->|yes| ok["Watch in hospital"]
  hr -->|no, or exhausted| tube["Intubate, by the most<br/>experienced person"]
```

Point at a box to see the recommendation behind it.

Grade 1: noise on breathing in only. Grade 2: also on breathing out. Grade 3: also a weak pulse on breathing in. Grade 4: close to stopping. The grades are general knowledge. No steroid with measles or herpes. Drooling and high fever: think of [epiglottitis](../epiglottitis-children/).
