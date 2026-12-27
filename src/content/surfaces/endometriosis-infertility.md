---
title: 'Endometriosis and the wish for a child'
license: cc-by-4.0
diagram:
  summary: 'Surgery, waiting or IVF?'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Endometriosis' }, { name: 'Infertility' }]
  specialties: [Gynaecology]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Women]
  boxes:
    start: [febrasgo-endo-inf-2025/lap, febrasgo-endo-inf-2025/horm]
    pain: none
    surg: [febrasgo-endo-inf-2025/deep, febrasgo-endo-inf-2025/exc]
    res: none
    old: none
    ivf: [febrasgo-endo-inf-2025/oma]
    try: none
    six: none
    talk: [febrasgo-endo-inf-2025/talk]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Endometriosis and the wish for a child' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
      - { id: ovaries, label: Ovaries, latin: 'ovaria', select: ['TA98FEMALE:A09.1.01.001'], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
  - { from: 'box:ivf', to: ovaries, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Endometriosis and no pregnancy:<br/>ultrasound, tubes, sperm test"] --> pain{"Strong pain or organ<br/>at risk?"}
  pain -->|yes| surg["Surgery: remove<br/>all disease"]
  surg --> res["First check egg reserve;<br/>perhaps freeze eggs"]
  pain -->|no| old{"Over 35, tubes closed<br/>or poor sperm?"}
  res --> old
  old -->|yes| ivf["IVF; ovarian cysts<br/>usually stay"]
  old -->|no| try["Try for some months, or<br/>insemination"]
  try --> six{"Pregnant?"}
  six -->|no| ivf
  six -->|yes| talk["Usual care; know<br/>the small extra risks"]
  ivf --> talk
```

Point at a box to see the recommendation behind it.

Hormones stop the pain but also prevent pregnancy. Which tests, the age of 35 and freezing eggs before surgery are general knowledge.
