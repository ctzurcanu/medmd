---
title: 'Pelvic organ prolapse: a pessary'
license: cc-by-4.0
diagram:
  summary: 'Support without an operation.'
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Pelvic organ prolapse' }]
  specialties: [Gynaecology, Rehabilitation]
  systems: [Reproductive system, Urinary system]
  stages: [Treatment]
  patients: [Women, Older people]
  boxes:
    start: [uk-pessary-2026/offer]
    want: none
    train: [uk-pessary-2026/offer]
    not1: [uk-pessary-2026/not]
    first: [uk-pessary-2026/not]
    thin: [uk-pessary-2026/oes]
    oes: [uk-pessary-2026/oes]
    fit: [uk-pessary-2026/ring]
    rev: [uk-pessary-2026/rev, uk-pessary-2026/ulc]
    self: [uk-pessary-2026/self, uk-pessary-2026/six]
    clin: [uk-pessary-2026/six]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pelvic organ prolapse: a pessary' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
  - { from: 'box:fit', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Feeling of a bulge<br/>in the vagina"] --> want{"Does it<br/>trouble her?"}
  want -->|no| train["Pelvic floor training;<br/>nothing else needed"]
  want -->|yes| not1{"Bleeding, infection or<br/>suspected cancer?"}
  not1 -->|yes| first["Find the<br/>cause first"]
  not1 -->|no| thin{"Very thin,<br/>sore skin?"}
  thin -->|yes| oes["Vaginal<br/>oestrogen"]
  thin -->|no| fit["Try a ring: walk, cough,<br/>pass urine"]
  oes --> fit
  fit --> rev["Check after 4–6 weeks: comfort,<br/>bleeding, sores"]
  rev --> self["Changes it herself:<br/>visit every 18 months"]
  rev --> clin["Changed at the clinic:<br/>at least every 6 months"]
```

Point at a box to see the recommendation behind it.

A prolapse without complaints needs no treatment (general knowledge). Surgery is a choice at any time.
