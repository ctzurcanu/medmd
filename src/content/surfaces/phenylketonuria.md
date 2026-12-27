---
title: 'Phenylketonuria (PKU)'
license: cc-by-4.0
diagram:
  summary: 'Found by the newborn blood spot.'
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Phenylketonuria' }]
  specialties: [Paediatrics, Medical genetics]
  systems: [Endocrine system, Nervous system]
  stages: [Treatment]
  patients: [Children, Adults]
  boxes:
    start: [eu-pku-2017/ex]
    lev: [eu-pku-2017/none, eu-pku-2017/mid, eu-pku-2017/life]
    no1: [eu-pku-2017/none]
    mid: [eu-pku-2017/mid]
    diet: [eu-pku-2017/ten, eu-pku-2017/life]
    bh: [eu-pku-2017/bh4]
    sap: [eu-pku-2017/bh4]
    aim: [eu-pku-2017/aim]
    preg: [eu-pku-2017/preg]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Phenylketonuria (PKU)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:diet', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Newborn test positive: phenylalanine,<br/>tyrosine, cofactor test"] --> lev{"Phenylalanine,<br/>µmol/L?"}
  lev -->|under 360| no1["No treatment;<br/>check in infancy"]
  lev -->|360–600| mid["Treat until<br/>age 12"]
  lev -->|over 600| diet["Diet before day 10,<br/>for life"]
  mid --> bh{"Falls with<br/>BH4?"}
  diet --> bh
  bh -->|yes| sap["Sapropterin,<br/>easier diet"]
  bh -->|no| aim["Aim: 120–360 to age 12,<br/>then up to 600"]
  sap --> aim
  aim --> preg["Before and in pregnancy<br/>120–360"]
```

Point at a box to see the recommendation behind it.

No aspartame. High levels in pregnancy harm the baby. (General knowledge.)
