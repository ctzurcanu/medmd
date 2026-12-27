---
title: 'Preventing early birth'
license: us-public-domain
diagram:
  summary: 'Short cervix, an earlier early birth, or signs of labour.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Preterm birth' }]
  specialties: [Obstetrics]
  systems: [Reproductive system]
  stages: [Prevention, Diagnosis]
  patients: [Pregnant women]
  boxes:
    start: none
    now: [va-pregnancy-2023/fib]
    fib: [va-pregnancy-2023/fib]
    hist: [va-pregnancy-2023/prog]
    prog: [va-pregnancy-2023/prog]
    rout: [va-pregnancy-2023/vis]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventing early birth' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Worry about<br/>an early birth"] --> now{"Signs of labour at<br/>24–34 weeks?"}
  now -->|yes| fib["Fetal fibronectin test to<br/>judge the risk"]
  now -->|no| hist{"Short cervix, or an earlier<br/>spontaneous early birth?"}
  hist -->|yes| prog["Vaginal progesterone, or<br/>a stitch in the cervix"]
  hist -->|no| rout["Usual care"]
```

Point at a box to see the recommendation behind it.

For aspirin to prevent another early birth the evidence was not enough.
