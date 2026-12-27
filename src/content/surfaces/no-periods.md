---
title: 'No periods'
license: za-ndoh
diagram:
  summary: 'From the pregnancy test to the hormone test.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Amenorrhoea' }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system, Endocrine system]
  stages: [Diagnosis]
  patients: [Women]
  boxes:
    start: [za-gyn/am1]
    prim: [za-gyn/am1]
    ref: [za-gyn/am5]
    test: [za-gyn/am2]
    res: [za-gyn/am2, za-gyn/am3]
    poi: [za-gyn/am3, za-gyn/am5]
    pc: [za-gyn/am3, za-gyn/am5]
    oth: [za-gyn/am2]
    chal: [za-gyn/am4]
    bleed: [za-gyn/am4, za-gyn/am5]
    ok: [za-gyn/am4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'No periods' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: ovaries, label: Ovaries, latin: 'ovaria', select: ['TA98FEMALE:A09.1.01.001'], view: front }
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:poi', to: ovaries, type: shown-on-body }
  - { from: 'box:pc', to: ovaries, type: shown-on-body }
  - { from: 'box:chal', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["No periods"] --> prim{"Never had one<br/>by 16?"}
  prim -->|yes| ref["Refer"]
  prim -->|no, stopped| test["Pregnancy test, ultrasound,<br/>TSH, FSH, LH, prolactin"]
  test --> res{"Result?"}
  res -->|FSH high| poi["Ovaries may be<br/>failing early: refer"]
  res -->|LH over twice FSH| pc["Polycystic ovaries<br/>possible: refer"]
  res -->|TSH or prolactin| oth["Treat that<br/>cause"]
  res -->|normal| chal["Progestogen for<br/>10 days"]
  chal --> bleed{"Bleed within<br/>5–7 days?"}
  bleed -->|yes| ok["Ovaries make oestrogen:<br/>follow up"]
  bleed -->|no| ref
```

Point at a box to see the recommendation behind it.

"Stopped" means none for 3 months after regular periods, or 6 months after irregular ones. That a bleed shows the body makes oestrogen is general knowledge. See also [polycystic ovary syndrome](../pcos-diagnosis/) and [early menopause](../premature-ovarian-insufficiency/).
