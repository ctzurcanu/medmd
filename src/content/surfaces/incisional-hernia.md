---
title: 'Hernia in an old operation scar'
license: cc-by-4.0
diagram:
  summary: 'Prepare, close the gap, use a mesh.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Incisional hernia' }]
  specialties: [Surgery]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    em: none
    now: none
    risk: [ehs-midline-2023/smoke]
    prep: [ehs-midline-2023/smoke]
    op: [ehs-midline-2023/mesh, ehs-midline-2023/close]
    way: [ehs-midline-2023/way, ehs-midline-2023/care]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Hernia in an old operation scar' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Bulge in the scar<br/>of the midline"] --> em{"Hard, painful<br/>or vomiting?"}
  em -->|yes| now["Emergency:<br/>bowel may be trapped"]
  em -->|no| risk{"Smoking, high weight or<br/>uncontrolled diabetes?"}
  risk -->|yes| prep["Improve first; no smoking<br/>for over 4 weeks"]
  risk -->|no| op["Close the gap and<br/>strengthen with a mesh"]
  prep --> op
  op --> way["Keyhole or open; keep mesh<br/>away from the bowel"]
```

Point at a box to see the recommendation behind it.

Weight, diabetes and the emergency box are general knowledge. See [strangulated hernia](../strangulated-hernia/).
