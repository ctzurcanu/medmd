---
title: 'Attacks of high blood pressure'
license: za-ndoh
diagram:
  summary: 'Phaeochromocytoma: test, then alpha before beta.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Phaeochromocytoma' }]
  specialties: [Endocrinology]
  systems: [Endocrine system, Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-endo/f1]
    ur: [za-endo/f1]
    no: [za-endo/f1]
    al: [za-endo/f2]
    be: [za-endo/f2]
    op: [za-endo/f2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Attacks of high blood pressure' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: adrenals, label: Adrenal glands, latin: 'glandulae suprarenales', select: ['ZA:Suprarenal gland.l', 'ZA:Suprarenal gland.r'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:start', to: adrenals, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Attacks of headache, sweating<br/>and palpitations"] --> ur{"Metanephrines in 24-hour<br/>urine twice normal?"}
  ur -->|no| no["Unlikely; repeat<br/>during an attack"]
  ur -->|yes| al["Doxazosin first"]
  al --> be["Beta-blocker only<br/>afterwards"]
  be --> op["Scan and surgery"]
```

Point at a box to see the recommendation behind it.

A beta-blocker alone can push the blood pressure dangerously high.
