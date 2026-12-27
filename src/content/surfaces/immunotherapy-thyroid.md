---
title: 'Thyroid problems during cancer immunotherapy'
license: cc-by-4.0
diagram:
  summary: 'What to do when thyroid tests change on immune checkpoint inhibitors.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Thyroiditis' }, { name: 'Hypothyroidism' }, { name: 'Thyrotoxicosis' }]
  specialties: [Endocrinology, Oncology]
  systems: [Endocrine system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [ese-ici-2022/cont]
    type: none
    tox: [ese-ici-2022/mild, ese-ici-2022/bb]
    watch1: [ese-ici-2022/mild]
    bb: [ese-ici-2022/bb]
    sevr: [ese-ici-2022/nothy, ese-ici-2022/talk]
    hypo: [ese-ici-2022/lt4, ese-ici-2022/nolt4]
    first: [ese-ici-2022/first]
    watch2: [ese-ici-2022/nolt4, ese-ici-2022/mild]
    lt4: [ese-ici-2022/lt4]
    fu: [ese-ici-2022/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Thyroid problems during cancer immunotherapy' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Abnormal thyroid tests on a<br/>checkpoint inhibitor,<br/>which can continue"] --> type{"Overactive or<br/>underactive?"}
  type -->|overactive| tox{"Symptoms?"}
  tox -->|none| watch1["Monitor"]
  tox -->|yes| bb["Beta-blocker"]
  tox -->|severe, or eye disease| sevr["Consider high-dose steroids;<br/>discuss a pause"]
  type -->|underactive| hypo{"Free T4 low and<br/>TSH above 10?"}
  hypo -->|no| watch2["Monitor"]
  hypo -->|yes| first["Exclude adrenal<br/>insufficiency first"]
  first --> lt4["Levothyroxine"]
  watch1 --> fu["Keep checking, also after<br/>immunotherapy ends"]
  bb --> fu
  lt4 --> fu
  watch2 --> fu
```

Point at a box to see the recommendation behind it.

See also [pituitary and adrenal problems](../immunotherapy-pituitary-adrenal/).
