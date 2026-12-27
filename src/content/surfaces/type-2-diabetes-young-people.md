---
title: 'Type 2 diabetes in young people'
license: cc-by-nc-4.0
diagram:
  summary: 'First treatment by HbA1c and ketones, then step by step.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Type 2 diabetes' }]
  specialties: [Paediatrics, Endocrinology]
  systems: [Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: [ispad-t2d-2024/ab]
    lvl: none
    met: [ispad-t2d-2024/met]
    bas: [ispad-t2d-2024/bas]
    dka: [ispad-t2d-2024/dka]
    tgt: [ispad-t2d-2024/tgt]
    ok: [ispad-t2d-2024/tgt]
    add: [ispad-t2d-2024/add]
    ins: [ispad-t2d-2024/ins]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Type 2 diabetes in young people' }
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
  start["New diabetes in an adolescent:<br/>antibodies, HbA1c, ketones"] --> lvl{"HbA1c and<br/>ketones?"}
  lvl -->|below 8.5%| met["Metformin +<br/>healthy living"]
  lvl -->|8.5% or more, no ketosis| bas["Basal insulin +<br/>metformin"]
  lvl -->|ketoacidosis| dka["Long- and short-acting<br/>insulin first"]
  dka --> bas
  bas --> tgt{"HbA1c below 6.5%<br/>at 3 months?"}
  met --> tgt
  tgt -->|yes| ok["Continue; check every<br/>3 months"]
  tgt -->|no| add["Add GLP-1 agonist or<br/>SGLT2 inhibitor"]
  add -->|still high| ins["Maximise insulin"]
```

Point at a box to see the recommendation behind it.

See also [diabetic ketoacidosis](../diabetic-ketoacidosis/), which is written for adults.
