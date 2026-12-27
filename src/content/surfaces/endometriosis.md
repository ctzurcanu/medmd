---
title: 'Endometriosis: pain'
license: cc-by-nc-4.0
diagram:
  summary: 'When to suspect it, hormones and surgery.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Endometriosis' }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Women]
  boxes:
    start: [eshre-endometriosis-2022/sus]
    img: [eshre-endometriosis-2022/img, eshre-endometriosis-2022/nobio]
    preg: none
    fert: [eshre-endometriosis-2022/nosup]
    h1: [eshre-endometriosis-2022/horm, eshre-endometriosis-2022/nsaid]
    ok: none
    go: [eshre-endometriosis-2022/horm]
    h2: [eshre-endometriosis-2022/gnrh]
    surg: [eshre-endometriosis-2022/surg, eshre-endometriosis-2022/deep, eshre-endometriosis-2022/post]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Endometriosis: pain' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
      - { id: ovaries, label: Ovaries, latin: 'ovaria', select: ['TA98FEMALE:A09.1.01.001'], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
  - { from: 'box:start', to: ovaries, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Painful periods, pain with sex,<br/>urine or bowel movements"] --> img["Ultrasound or MRI; a normal<br/>scan does not rule it out"]
  img --> preg{"Wants to become<br/>pregnant now?"}
  preg -->|yes| fert["Fertility assessment; hormones<br/>do not improve fertility"]
  preg -->|no| h1["Combined contraceptive or<br/>progestogen; NSAID"]
  h1 --> ok{"Better?"}
  ok -->|yes| go["Continue"]
  ok -->|no| h2["GnRH agonist with add-back,<br/>or antagonist"]
  ok -->|no, or prefers it| surg["Surgery; deep disease in<br/>a centre of expertise"]
```

Point at a box to see the recommendation behind it.

Hormones and surgery are both options, and the choice is shared. See [infertility assessment](../infertility-assessment/).
