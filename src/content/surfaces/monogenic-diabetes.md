---
title: 'Diabetes from one gene'
license: cc-by-nc-4.0
diagram:
  summary: 'Babies under 6 months, and families over generations.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Monogenic diabetes' }]
  specialties: [Endocrinology, Paediatrics]
  systems: [Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: [ispad-monogenic-2022/neo, ispad-monogenic-2022/mody]
    age: [ispad-monogenic-2022/neo]
    gene: [ispad-monogenic-2022/neo]
    kir: [ispad-monogenic-2022/su]
    tab: [ispad-monogenic-2022/su]
    ins: none
    ab: [ispad-monogenic-2022/mody]
    t1: none
    panel: [ispad-monogenic-2022/ngs, ispad-monogenic-2022/gck]
    which: [ispad-monogenic-2022/gck]
    none: [ispad-monogenic-2022/gck]
    hnf: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Diabetes from one gene' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: pancreas, label: Pancreas, latin: 'pancreas', select: ['ZA:Pancreas'], view: front }
links:
  - { from: 'box:start', to: pancreas, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Diabetes in<br/>a child"] --> age{"Under 6 months<br/>of age?"}
  age -->|yes| gene["Insulin, and a genetic<br/>test at once"]
  gene --> kir{"Potassium channel<br/>gene changed?"}
  kir -->|yes| tab["Change to sulfonylurea<br/>tablets in hospital"]
  kir -->|no| ins["Go on with<br/>insulin"]
  age -->|no| ab{"No antibodies, and a parent<br/>with early diabetes?"}
  ab -->|no| t1["Type 1 or<br/>type 2"]
  ab -->|yes| panel["Gene panel"]
  panel --> which{"Which<br/>gene?"}
  which -->|GCK| none["Usually no<br/>medicine"]
  which -->|HNF1A or HNF4A| hnf["Low-dose<br/>sulfonylurea"]
```

Point at a box to see the recommendation behind it.

No medicine with GCK, and sulfonylurea with HNF1A or HNF4A, are general knowledge.
