---
title: 'Medullary thyroid cancer'
license: nci-text
diagram:
  summary: 'Every patient gets a gene test.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Medullary thyroid carcinoma' }]
  specialties: [Oncology, Endocrinology]
  systems: [Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: [nci-mtc/a]
    cal: [nci-mtc/f]
    gene: [nci-mtc/b]
    ph: [nci-mtc/c]
    first: [nci-mtc/c]
    op: [nci-mtc/d]
    fam: [nci-mtc/b, nci-mtc/d]
    early: [nci-mtc/d]
    fu: [nci-mtc/f]
    far: [nci-mtc/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Medullary thyroid cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Thyroid lump: needle test shows<br/>medullary cancer"] --> cal["Calcitonin and CEA,<br/>ultrasound of the neck"]
  cal --> gene["Test the RET gene"]
  gene --> ph{"Phaeochromocytoma<br/>too?"}
  ph -->|yes| first["Treat that first"]
  ph -->|no| op["Remove the whole thyroid<br/>and lymph nodes"]
  first --> op
  gene -->|RET changed| fam["Test the family"]
  fam --> early["Children with the change: thyroid<br/>out early, age by the change"]
  op --> fu["Calcitonin and CEA<br/>every 6–12 months"]
  fu -->|"rising, spread"| far["Targeted medicine<br/>against RET"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Which to treat first, lymph nodes and the times of checks are general knowledge.
