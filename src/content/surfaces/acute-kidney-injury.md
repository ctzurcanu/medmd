---
title: 'Kidneys suddenly fail (acute kidney injury)'
license: cc-by-4.0
diagram:
  summary: 'Before, in or after the kidney?'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Acute kidney injury' }]
  specialties: [Nephrology, Intensive care]
  systems: [Urinary system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [jpn-aki-2016/def]
    dang: [jpn-aki-2016/rrt]
    dial: [jpn-aki-2016/rrt]
    stop: none
    block: none
    drain: none
    dry: [jpn-aki-2016/pre]
    fluid: [jpn-aki-2016/dop]
    ren: [jpn-aki-2016/pre, jpn-aki-2016/diu]
    chk: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Kidneys suddenly fail (acute kidney injury)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:start', to: kidneys, type: shown-on-body }
  - { from: 'box:block', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Creatinine up, or little urine<br/>for 6 hours"] --> dang{"High potassium, acid blood<br/>or fluid in the lungs?"}
  dang -->|yes, not treatable| dial["Dialysis"]
  dang -->|no| stop["Stop harmful medicines;<br/>urine test"]
  stop --> block{"Ultrasound:<br/>blocked?"}
  block -->|yes| drain["Drain the<br/>urine"]
  block -->|no| dry{"Too little<br/>fluid or pressure?"}
  dry -->|yes| fluid["Fluids, correct pressure;<br/>no low-dose dopamine"]
  dry -->|no| ren["Damage in the kidney: kidney doctor;<br/>diuretic only for excess fluid"]
  fluid --> chk["Creatinine every day,<br/>and again after 3 months"]
  ren --> chk
```

Point at a box to see the recommendation behind it.

Harmful medicines are for example ibuprofen, some antibiotics and contrast. Reasons for dialysis, ultrasound and the later check are general knowledge.
