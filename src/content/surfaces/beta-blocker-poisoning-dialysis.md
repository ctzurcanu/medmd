---
title: 'Beta-blocker poisoning: is dialysis useful?'
license: cc-by-4.0
diagram:
  summary: 'Only for some drugs, and with weak kidneys.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Beta-blocker poisoning' }]
  specialties: [Emergency medicine, Intensive care, Nephrology]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    which: none
    no: [extrip-beta-2021/prop]
    kid: [extrip-beta-2021/none]
    nr: [extrip-beta-2021/none]
    sick: [extrip-beta-2021/aten, extrip-beta-2021/sot, extrip-beta-2021/qt]
    hd: [extrip-beta-2021/aten, extrip-beta-2021/sot]
    wait: [extrip-beta-2021/qt]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Beta-blocker poisoning: is dialysis useful?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
  - { from: 'box:kid', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Severe poisoning: full<br/>supportive care"] --> which{"Which drug?"}
  which -->|propranolol| no["Dialysis does not help"]
  which -->|atenolol or sotalol| kid{"Kidney<br/>impairment?"}
  kid -->|no| nr["No recommendation<br/>either way"]
  kid -->|yes| sick{"Slow heart and low pressure not responding,<br/>or torsades with sotalol?"}
  sick -->|yes| hd["Dialysis suggested"]
  sick -->|no| wait["Supportive care; not for a<br/>long QT alone"]
```

Point at a box to see the recommendation behind it.

The evidence is of very low certainty. Start with [poisoning: first steps](../poisoning-first-steps/).
