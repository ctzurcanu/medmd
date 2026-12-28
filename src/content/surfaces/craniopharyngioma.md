---
title: 'Craniopharyngioma in children'
license: nci-text
diagram:
  summary: 'Harmless cells in a dangerous place.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Craniopharyngioma' }]
  specialties: [Neurosurgery, Endocrinology, Paediatrics]
  systems: [Nervous system, Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: [nci-cranio/a]
    test: [nci-cranio/b]
    horm: none
    repl: none
    cyst: [nci-cranio/e]
    dra: [nci-cranio/e]
    safe: [nci-cranio/c, nci-cranio/d]
    all: [nci-cranio/c]
    part: [nci-cranio/d]
    fu: [nci-cranio/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Craniopharyngioma in children' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Grows slowly, thirsty, headache,<br/>sees less at the sides"] --> test["MRI, eye test, hormones<br/>and sodium"]
  test --> horm{"Cortisol or<br/>thyroid low?"}
  horm -->|yes| repl["Replace cortisol before surgery,<br/>then thyroid"]
  horm -->|no| cyst{"Large cyst<br/>pressing?"}
  repl --> cyst
  cyst -->|yes| dra["Drain<br/>the cyst"]
  cyst -->|no| safe{"Can all be removed<br/>without harm?"}
  dra --> safe
  safe -->|yes| all["Remove<br/>it all"]
  safe -->|no| part["Remove a part,<br/>then radiation"]
  all --> fu["For life: hormones, weight,<br/>eyes, MRI"]
  part --> fu
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Sodium and the order of hormones are general knowledge.
