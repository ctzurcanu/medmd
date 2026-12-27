---
title: 'Chiari malformation in children'
license: cc-by-4.0
diagram:
  summary: 'Often found by chance: when to operate.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chiari malformation' }]
  specialties: [Neurology, Neurosurgery, Paediatrics]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: [chiari-2021/def]
    hyd: [chiari-2021/hyd]
    sh: [chiari-2021/hyd]
    sym: [chiari-2021/sym]
    op: [chiari-2021/sym]
    syr: [chiari-2021/syr]
    fu: [chiari-2021/none]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Chiari malformation in children' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
  - { from: 'box:syr', to: spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cerebellar tonsils 5 mm or more<br/>too low on MRI"] --> hyd{"Water on<br/>the brain?"}
  hyd -->|yes| sh["Treat that<br/>first"]
  hyd -->|no| sym{"Headache on coughing, trouble<br/>swallowing, pauses in breath?"}
  sh --> sym
  sym -->|yes| op["Surgery to<br/>give room"]
  sym -->|no| syr{"Cyst in the cord over<br/>5–8 mm, or growing?"}
  syr -->|yes| op
  syr -->|no| fu["Examination and MRI until<br/>the end of growth"]
```

Point at a box to see the recommendation behind it.

The typical symptoms are general knowledge.
