---
title: 'Ending a pregnancy safely'
license: za-ndoh
diagram:
  summary: 'Medicines or vacuum, by week of pregnancy.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Termination of pregnancy' }]
  specialties: [Gynaecology, Obstetrics]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Pregnant women]
  boxes:
    start: [za-gyn/tp1, za-gyn/tp6]
    week: [za-gyn/tp2, za-gyn/tp5]
    early: [za-gyn/tp2]
    med: [za-gyn/tp3]
    vac: [za-gyn/tp2]
    bl: [za-gyn/tp4]
    urg: [za-gyn/tp4]
    late: [za-gyn/tp5]
    fu: [za-gyn/tp6]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Ending a pregnancy safely' }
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
  start["Counselling and<br/>ultrasound"] --> week{"Weeks?"}
  week -->|up to 12| early{"Her choice"}
  early -->|medicines| med["Mifepristone, then misoprostol<br/>after 1–2 days"]
  early -->|vacuum| vac["Manual vacuum"]
  med --> bl{"Bleeding<br/>started?"}
  bl -->|no| urg["Urgent check: ectopic<br/>or incomplete?"]
  bl -->|yes| fu["Counselling and<br/>contraception"]
  vac --> fu
  week -->|over 12| late["In hospital: mifepristone, then<br/>misoprostol every 3 hours"]
  late --> fu
```

Point at a box to see the recommendation behind it.

The law differs in each country. In South Africa it is on request up to 12 weeks, and later only for listed reasons. See also [starting contraception](../starting-combined-contraception/).
