---
title: 'Before an emergency belly operation'
license: cc-by-4.0
diagram:
  summary: 'The first hours.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Acute abdomen' }]
  specialties: [Surgery, Anaesthesia]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [eras-laparotomy-2021/res]
    sep: [eras-laparotomy-2021/sep]
    ab: [eras-laparotomy-2021/sep]
    ct: [eras-laparotomy-2021/ct]
    op: none
    score: [eras-laparotomy-2021/risk, eras-laparotomy-2021/frail]
    wait: none
    go: [eras-laparotomy-2021/glu, eras-laparotomy-2021/risk]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Before an emergency belly operation' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Very ill with belly pain: fluids,<br/>oxygen, lactate, now"] --> sep{"Sepsis?"}
  sep -->|yes| ab["Antibiotics<br/>at once"]
  sep -->|no| ct["CT with contrast,<br/>read at once"]
  ab --> ct
  ct --> op{"Operation<br/>needed?"}
  op -->|no| wait["Watch closely,<br/>look again"]
  op -->|yes| score["Risk score; over 65 also<br/>frailty and thinking"]
  score --> go["Theatre with senior staff;<br/>glucose 8–10 mmol/L; then ICU"]
```

Point at a box to see the recommendation behind it.

Senior staff and a bed in intensive care are general knowledge. Talk with patient and family about what matters to them before a high-risk operation.
