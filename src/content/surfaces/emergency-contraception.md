---
title: 'Emergency contraception'
license: cdc-public-domain
diagram:
  summary: 'Which method, how fast, and what comes after.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Contraception' }]
  specialties: [Gynaecology, General practice, Emergency medicine]
  systems: [Reproductive system]
  stages: [Prevention]
  patients: [Women]
  boxes:
    start: none
    iudq: [cdc-spr-ec-2024/iud]
    iud: [cdc-spr-ec-2024/iud]
    late: [cdc-spr-ec-2024/cmp]
    upa: [cdc-spr-ec-2024/pill, cdc-spr-ec-2024/cmp]
    lng: [cdc-spr-ec-2024/pill, cdc-spr-ec-2024/cmp]
    au: [cdc-spr-ec-2024/upa]
    al: [cdc-spr-ec-2024/lng]
    test: [cdc-spr-ec-2024/test, cdc-spr-ec-2024/vom]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Emergency contraception' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:iud', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Unprotected sex in<br/>the past 5 days"] --> iudq{"Copper IUD wanted<br/>and possible?"}
  iudq -->|yes| iud["Copper IUD:<br/>most effective"]
  iudq -->|no| late{"Over 3 days ago,<br/>or obesity?"}
  late -->|yes| upa["Ulipristal 30 mg"]
  late -->|no| lng["Levonorgestrel 1.5 mg<br/>or ulipristal"]
  upa --> au["Hormonal contraception<br/>after 5 days"]
  lng --> al["After levonorgestrel: regular<br/>contraception at once"]
  au --> test["No bleed in 3 weeks:<br/>pregnancy test"]
  al --> test
```

Point at a box to see the recommendation behind it.

Vomiting within 3 hours of the tablet: take another dose. Condoms are needed for 7 days after regular contraception starts.
