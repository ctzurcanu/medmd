---
title: 'Diabetes: eye check'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'When to look, and when to send on.'
  topic: "Eyes, ears, nose and teeth"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Diabetic retinopathy' }]
  specialties: [Ophthalmology, Endocrinology]
  systems: [Sense organs]
  stages: [Screening]
  patients: [Adults, Pregnant women]
  boxes:
    start: none
    type: [aios-dr-2021/t1, aios-dr-2021/t2, aios-dr-2021/preg]
    a: [aios-dr-2021/t1]
    b: [aios-dr-2021/t2]
    c: [aios-dr-2021/preg]
    pic: none
    res: [aios-dr-2021/ref]
    yr: [aios-dr-2021/t2]
    ref: [aios-dr-2021/ref]
    urg: [aios-dr-2021/urg]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Diabetes: eye check' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Person with<br/>diabetes"] --> type{"Which?"}
  type -->|type 1| a["First check within<br/>5 years"]
  type -->|type 2| b["First check<br/>at diagnosis"]
  type -->|pregnant| c["Early, and in<br/>every trimester"]
  a --> pic["Photo of the back<br/>of both eyes"]
  b --> pic
  c --> pic
  pic --> res{"Result?"}
  res -->|none or mild| yr["Again in<br/>a year"]
  res -->|moderate| ref["Eye<br/>doctor"]
  res -->|"severe, new vessels or<br/>swollen macula"| urg["Eye doctor,<br/>urgent"]
```

Point at a box to see the recommendation behind it.

Diabetes that begins in pregnancy does not need this check. Sudden loss of sight, flashes or a curtain: the same day (general knowledge).
