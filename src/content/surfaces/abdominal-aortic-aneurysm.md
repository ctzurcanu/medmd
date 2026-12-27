---
title: 'Abdominal aortic aneurysm'
license: cc-by-nc-4.0
diagram:
  summary: 'When to repair, and how.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Abdominal aortic aneurysm' }]
  specialties: [Vascular surgery]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults, Older people]
  boxes:
    start: none
    rup: [ksvs-aaa-2026/rup, ksvs-aaa-2026/low]
    now: [ksvs-aaa-2026/rup, ksvs-aaa-2026/low]
    pain: [ksvs-aaa-2026/pain]
    ct: [ksvs-aaa-2026/pain]
    size: [ksvs-aaa-2026/size]
    watch: none
    age: [ksvs-aaa-2026/evar, ksvs-aaa-2026/open]
    open: [ksvs-aaa-2026/open]
    evar: [ksvs-aaa-2026/evar]
    leak: [ksvs-aaa-2026/leak]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Abdominal aortic aneurysm' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Wide aorta on<br/>ultrasound"] --> rup{"Sudden pain<br/>and collapse?"}
  rup -->|yes| now["Theatre now; keep pressure low;<br/>stent graft when it fits"]
  rup -->|no| pain{"Pain in belly<br/>or back?"}
  pain -->|yes| ct["CT today; repair soon,<br/>but not blindly by night"]
  pain -->|no| size{"5.0–5.5 cm<br/>or more?"}
  size -->|no| watch["Stop smoking; ultrasound every<br/>6 months to 3 years by size"]
  size -->|yes| age{"Under 70 with a long<br/>life expectancy?"}
  ct --> age
  age -->|yes| open["Think of<br/>open surgery"]
  age -->|no| evar["Stent graft, when<br/>the shape fits"]
  evar --> leak["Scan regularly for life:<br/>leak or growth is treated"]
```

Point at a box to see the recommendation behind it.

Women are often treated from 5.0 cm. That, the times of ultrasound and scans for life are general knowledge. See also [screening](../abdominal-aortic-aneurysm-screening/).
