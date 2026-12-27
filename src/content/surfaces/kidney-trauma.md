---
title: 'Kidney injury from trauma'
license: cc-by-4.0
diagram:
  summary: 'CT if stable, and embolisation before surgery.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Kidney trauma' }]
  specialties: [Surgery, Urology, Emergency medicine]
  systems: [Urinary system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    op: [wses-kidney-trauma-2019/op]
    ct: [wses-kidney-trauma-2019/ct]
    bl: [wses-kidney-trauma-2019/ang]
    ang: [wses-kidney-trauma-2019/ang]
    nom: [wses-kidney-trauma-2019/nom, wses-kidney-trauma-2019/uri]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Kidney injury from trauma' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:start', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start{"Stable, or stabilised<br/>with fluids and blood?"} -->|no| op["Operate"]
  start -->|yes| ct["CT with contrast and<br/>a delayed phase"]
  ct --> bl{"Arterial bleeding, false<br/>aneurysm or fistula?"}
  bl -->|yes| ang["Selective<br/>angioembolisation"]
  bl -->|no| nom["Non-operative treatment,<br/>whatever the grade"]
  ang --> nom
```

Point at a box to see the recommendation behind it.

Severe injuries are treated without surgery only where an operating room, surgeons, blood and intensive care are ready. See also [spleen injury](../spleen-injury/).
