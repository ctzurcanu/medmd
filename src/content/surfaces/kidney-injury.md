---
title: 'Kidney injury'
license: cc-by-4.0
diagram:
  summary: 'Imaging, watching, embolisation or surgery, by the state of the circulation.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Kidney injury' }]
  specialties: [Emergency surgery, Urology, Radiology]
  systems: [Urinary system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    stab: [wses-kidney-2019/dep, wses-kidney-2019/fast]
    op: [wses-kidney-2019/op, wses-kidney-2019/vein]
    ct: [wses-kidney-2019/ct, wses-kidney-2019/us]
    vein: [wses-kidney-2019/vein]
    bleed: [wses-kidney-2019/angio]
    angio: [wses-kidney-2019/angio, wses-kidney-2019/child]
    works: [wses-kidney-2019/again]
    again: [wses-kidney-2019/again]
    nom: [wses-kidney-2019/nom, wses-kidney-2019/leak]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Kidney injury' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:ct', to: kidneys, type: shown-on-body }
  - { from: 'box:angio', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected kidney injury"] --> stab{"Stable, or stabilised<br/>by resuscitation?"}
  stab -->|no| op["Surgery"]
  stab -->|yes| ct["CT with contrast and a<br/>delayed urographic phase"]
  ct --> vein{"Main renal vein torn,<br/>still bleeding?"}
  vein -->|yes| op
  vein -->|no| bleed{"Arterial leak on CT, or blood<br/>in urine that goes on?"}
  bleed -->|yes| angio["Angiography, with<br/>selective embolisation"]
  bleed -->|no| nom["No operation: observe,<br/>whatever the grade"]
  angio --> works{"Bleeding stopped?"}
  works -->|yes| nom
  works -->|no| again["Consider repeating<br/>embolisation"]
```

Point at a box to see the recommendation behind it.

In pregnant women and children who are stable, ultrasound can replace CT.
