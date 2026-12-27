---
title: 'Pregnancy after weight-loss surgery'
license: cc-by-4.0
diagram:
  summary: 'Before, during and the test for diabetes.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Obesity' }, { name: 'Bariatric surgery' }]
  specialties: [Obstetrics, Endocrinology]
  systems: [Reproductive system, Digestive system]
  stages: [Prevention, Follow-up]
  patients: [Pregnant women, Women]
  boxes:
    start: none
    st: [bariatric-preg-2019/wait]
    w: [bariatric-preg-2019/wait]
    vit: [bariatric-preg-2019/fol, bariatric-preg-2019/multi]
    tri: [bariatric-preg-2019/lab]
    band: [bariatric-preg-2019/gdm]
    ogtt: [bariatric-preg-2019/gdm]
    home: [bariatric-preg-2019/gdm]
    dump: [bariatric-preg-2019/dump]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pregnancy after weight-loss surgery' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:start', to: stomach, type: shown-on-body }
  - { from: 'box:tri', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Wish for a child after<br/>weight-loss surgery"] --> st{"Weight stable?"}
  st -->|no| w["Wait; reliable<br/>contraception"]
  w --> st
  st -->|yes| vit["Folic acid and<br/>multivitamins"]
  vit --> tri["Pregnant: blood tests<br/>every 3 months"]
  tri --> band{"Gastric band<br/>only?"}
  band -->|yes| ogtt["Sugar drink test at<br/>24–28 weeks"]
  band -->|no| home["Measure blood sugar<br/>at home for a week"]
  home --> dump["Dumping: small meals,<br/>little sugar"]
```

Point at a box to see the recommendation behind it.

The pill may not be absorbed well after a bypass; that, and the week of measuring at home, are general knowledge here.
