---
title: 'Ependymoma in children'
license: nci-text
diagram:
  summary: 'A tumour in brain or spine: surgery decides much.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Ependymoma' }]
  specialties: [Oncology, Neurosurgery, Paediatrics]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: none
    op: [nci-ependymoma/a]
    age: [nci-ependymoma/e]
    che: [nci-ependymoma/e]
    rest: [nci-ependymoma/b, nci-ependymoma/c, nci-ependymoma/d]
    rad: [nci-ependymoma/b]
    again: [nci-ependymoma/c]
    spr: [nci-ependymoma/d]
    fu: [nci-ependymoma/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Ependymoma in children' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
  - { from: 'box:spr', to: spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Vomiting, headache, unsteady, or a growing<br/>head: MRI of brain and spine"] --> op["Surgery: remove all<br/>if it is safe"]
  op --> age{"Under<br/>1 year?"}
  age -->|yes| che["Chemotherapy; radiation<br/>later"]
  age -->|no| rest{"What<br/>remains?"}
  rest -->|nothing| rad["Radiation of<br/>that place"]
  rest -->|a part| again["Second surgery or chemotherapy,<br/>then radiation"]
  rest -->|spread| spr["Radiation of brain and spine,<br/>chemotherapy"]
  che --> fu["MRI every 3–4 months,<br/>then less often, for many years"]
  rad --> fu
  again --> fu
  spr --> fu
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
