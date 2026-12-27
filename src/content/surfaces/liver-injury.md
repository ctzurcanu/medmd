---
title: 'Injured liver'
license: cc-by-4.0
diagram:
  summary: 'Stable or not decides between watching, embolisation and an operation.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Liver injury' }]
  specialties: [Surgery, Emergency medicine, Traumatology]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    fast: [wses-liver-2020/fast]
    stable: [wses-liver-2020/nom, wses-liver-2020/om]
    ct: [wses-liver-2020/ct]
    other: [wses-liver-2020/nom]
    op: [wses-liver-2020/om, wses-liver-2020/control]
    still: [wses-liver-2020/ae2]
    emb2: [wses-liver-2020/ae2]
    blush: [wses-liver-2020/ae]
    emb: [wses-liver-2020/ae]
    watch: [wses-liver-2020/nom, wses-liver-2020/serial, wses-liver-2020/icu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Injured liver' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:ct', to: liver, type: shown-on-body }
  - { from: 'box:op', to: liver, type: shown-on-body }
  - { from: 'box:emb', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected<br/>liver injury"] --> fast["E-FAST ultrasound"]
  fast --> stable{"Stable, or responds<br/>to resuscitation?"}
  stable -->|yes| ct["CT scan<br/>with contrast"]
  ct --> other{"Other injury that<br/>needs surgery?"}
  other -->|yes| op["Operate: control bleeding<br/>and bile leak"]
  stable -->|no| op
  op --> still{"Arterial bleeding<br/>persists?"}
  still -->|yes| emb2["Embolisation"]
  other -->|no| blush{"Arterial blush<br/>on CT?"}
  blush -->|yes| emb["Angiography and<br/>embolisation may come first"]
  blush -->|no| watch["No surgery: repeated<br/>examinations and tests"]
  emb --> watch
```

Point at a box to see the recommendation behind it.

A patient who responds only for a time is treated without surgery only in selected settings, with surgeons, an operating room, embolisation and blood at hand. In stable children a blush is not an absolute reason for embolisation.
