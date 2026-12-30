---
title: 'Primary open-angle glaucoma screening'
license: uspstf
diagram:
  summary: 'Identify the limits of routine testing from age 40 and why a pressure reading cannot confirm or exclude glaucoma.'
  topic: 'Eyes, ears, nose and teeth'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Primary open-angle glaucoma' }]
  specialties: [General practice, Ophthalmology]
  systems: [Sense organs]
  stages: [Screening]
  patients: [Adults, Older adults]
  boxes:
    start: [uspstf-glaucoma-2022/scope]
    known: [uspstf-glaucoma-2022/scope]
    assess: [uspstf-glaucoma-2022/scope]
    uncertain: [uspstf-glaucoma-2022/screen]
    risk: [uspstf-glaucoma-2022/risk]
    pressure: [uspstf-glaucoma-2022/pressure]
    consider: [uspstf-glaucoma-2022/pressure]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Primary open-angle glaucoma screening' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:known', to: eyes, type: shown-on-body }
  - { from: 'box:pressure', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult aged 40 or older"] --> known{"Visual symptoms or<br/>known glaucoma?"}
  known -->|Yes| assess(["Use diagnostic or ongoing eye care"])
  known -->|No| uncertain["Benefit of primary care<br/>screening remains uncertain"]
  uncertain --> risk["Consider age, family history<br/>and individual circumstances"]
  risk -->|If testing| pressure["Eye pressure alone cannot<br/>confirm or exclude glaucoma"]
  pressure --> consider(["Interpret alongside optic nerve<br/>and visual field findings"])
```

A normal pressure reading does not rule out damage. See [open-angle glaucoma care](../glaucoma-open-angle/) for established disease.
