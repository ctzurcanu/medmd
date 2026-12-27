---
title: 'Miscarriage'
license: za-ndoh
diagram:
  summary: 'Which treatment when a pregnancy ends early.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Miscarriage' }]
  specialties: [Gynaecology, Obstetrics, Emergency medicine]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Pregnant women]
  boxes:
    start: [za-gyn/mi1]
    sep: [za-gyn/mi5]
    inf: [za-gyn/mi5, za-gyn/mi6]
    mole: [za-gyn/mi8]
    mref: [za-gyn/mi8]
    how: [za-gyn/mi1]
    vac: [za-gyn/mi1]
    kind: [za-gyn/mi2, za-gyn/mi3]
    sil: [za-gyn/mi2]
    inc: [za-gyn/mi3]
    fu: [za-gyn/mi4, za-gyn/mi7]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Miscarriage' }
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
  start["Miscarriage<br/>confirmed"] --> sep{"Fever or signs<br/>of sepsis?"}
  sep -->|yes| inf["Antibiotics by vein and urgent<br/>emptying under anaesthesia"]
  sep -->|no| mole{"Molar pregnancy<br/>suspected?"}
  mole -->|yes| mref["No misoprostol:<br/>refer"]
  mole -->|no| how{"Anaemia, unstable, or<br/>second trimester?"}
  how -->|yes| vac["Vacuum<br/>preferred"]
  how -->|no| kind{"Choice: vacuum,<br/>or medicines"}
  kind -->|vacuum| vac
  kind -->|not yet begun| sil["Misoprostol<br/>600 µg"]
  kind -->|incomplete| inc["Misoprostol<br/>800 µg"]
  sil --> fu["Check after 1 week; pregnancy<br/>test after 3 weeks"]
  inc --> fu
  vac --> fu
```

Point at a box to see the recommendation behind it.

Misoprostol can be repeated after 24 hours. Offer counselling to every woman. From 13 weeks, Rh-negative women get anti-D.
