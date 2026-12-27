---
title: 'Acromegaly'
license: cc-by-4.0
diagram:
  summary: 'Too much growth hormone in adults.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Acromegaly' }]
  specialties: [Endocrinology, Neurosurgery]
  systems: [Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    igf: none
    no1: none
    mri: none
    chk: [pit-acro-2020/colon, pit-acro-2020/bone]
    op: none
    ok: [pit-acro-2020/six]
    fu: [pit-acro-2020/six]
    lig: [pit-acro-2020/lig]
    ok2: [pit-acro-2020/peg, pit-acro-2020/pasi]
    peg: [pit-acro-2020/peg]
    pasi: [pit-acro-2020/pasi]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Acromegaly' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:mri', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Rings and shoes too small, coarse<br/>face, sweating, snoring"] --> igf{"IGF-I<br/>raised?"}
  igf -->|no| no1["Unlikely"]
  igf -->|yes| mri["Glucose test with growth hormone;<br/>MRI of the pituitary"]
  mri --> chk["Look for diabetes, high pressure,<br/>sleep apnoea, bowel polyps"]
  chk --> op["Surgery through<br/>the nose"]
  op --> ok{"IGF-I normal<br/>after 6–12 weeks?"}
  ok -->|yes| fu["Check<br/>every year"]
  ok -->|no| lig["Somatostatin medicine<br/>every month"]
  lig --> ok2{"Not enough:<br/>diabetes?"}
  ok2 -->|yes| peg["Pegvisomant"]
  ok2 -->|no| pasi["Pasireotide or pegvisomant;<br/>watch glucose"]
```

Point at a box to see the recommendation behind it.

Signs, tests and surgery first are general knowledge.
