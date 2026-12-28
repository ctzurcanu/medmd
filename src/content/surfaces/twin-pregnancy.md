---
title: 'Twins: ultrasound in pregnancy'
license: cc-by-4.0
diagram:
  summary: 'One placenta or two decides everything.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Pregnancy, twin' }]
  specialties: [Obstetrics]
  systems: [Reproductive system]
  stages: [Follow-up]
  patients: [Pregnant women]
  boxes:
    start: none
    chor: [isuog-twin-2025/chor]
    dc: [isuog-twin-2025/dc]
    mc: [isuog-twin-2025/mc]
    sign: [isuog-twin-2025/ttts, isuog-twin-2025/taps]
    cent: [isuog-twin-2025/cent]
    cx: [isuog-twin-2025/cx]
    birth: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Twins: ultrasound in pregnancy' }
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
  start["Two heartbeats<br/>on ultrasound"] --> chor{"At 11–13 weeks: one<br/>placenta or two?"}
  chor -->|two| dc["Scan at 20 weeks, then<br/>every 4 weeks"]
  chor -->|one| mc["Scan every 2 weeks<br/>from 16 weeks"]
  mc --> sign{"Fluid or growth differ,<br/>brain artery abnormal?"}
  sign -->|yes| cent["Fetal centre within days;<br/>laser for transfusion syndrome"]
  sign -->|no| cx["Cervix, blood pressure,<br/>iron"]
  dc --> cx
  cx --> birth["Birth planned: about 37–38 weeks with two,<br/>36–37 weeks with one placenta"]
```

Point at a box to see the recommendation behind it.

Blood pressure, iron and the weeks of birth are general knowledge. Sudden growth of the belly or breathlessness: the same day.
