---
title: 'No pregnancy yet: what to ask both'
license: cdc-public-domain
diagram:
  summary: 'One history for two people.'
  topic: Pregnancy and newborn
  anamnesis: Sexual and reproductive history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Infertility' }]
  specialties: [Gynaecology, Urology]
  systems: [Reproductive system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [cdc-qfp-2014/iw]
    early: none
    sex: [cdc-qfp-2014/iw]
    her: [cdc-qfp-2014/iw]
    horm: [cdc-qfp-2014/iw]
    his: [cdc-qfp-2014/im]
    life: [cdc-qfp-2014/im, cdc-qfp-2014/pw]
    tests: none
    wait: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'No pregnancy yet: what to ask both' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: ovaries, label: Ovaries, latin: 'ovaria', select: ['TA98FEMALE:A09.1.01.001'], view: front }
links:
  - { from: 'box:her', to: ovaries, type: shown-on-body }
---

```mermaid
flowchart TD
  start["How long trying?<br/>See both"] --> early{"12 months, or 6 when she is over 35,<br/>or a known cause?"}
  early -->|no| wait["Explain fertile days;<br/>folic acid; come back"]
  early -->|yes| sex["How often, on which days,<br/>any pain or trouble?"]
  sex --> her["She: periods, pregnancies, infections,<br/>operations, pain"]
  her --> horm["Milk from the breast, hair growth, weight,<br/>thyroid, hot flushes"]
  horm --> his["He: children, mumps, testicles, operations,<br/>diabetes, medicines, testosterone"]
  his --> life["Both: smoking, alcohol, drugs,<br/>heat, chemicals at work"]
  life --> tests["Test both at the<br/>same time"]
  click tests "/diagrams/infertility-assessment"
```

Point at a box to see the recommendation behind it.

The time limits, folic acid, mumps, testosterone and testing both are general knowledge.
