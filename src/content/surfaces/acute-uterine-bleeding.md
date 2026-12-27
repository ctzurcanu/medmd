---
title: 'Sudden heavy uterine bleeding'
license: cc-by-4.0
diagram:
  summary: 'Stop the bleeding outside pregnancy, then find the cause.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Abnormal uterine bleeding' }]
  specialties: [Gynaecology, Emergency medicine]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Women]
  boxes:
    start: [febrasgo-aub-2024/stab]
    un: [febrasgo-aub-2024/stab]
    iv: [febrasgo-aub-2024/txa]
    oes: [febrasgo-aub-2024/coc]
    coc: [febrasgo-aub-2024/coc, febrasgo-aub-2024/txa]
    prog: [febrasgo-aub-2024/prog, febrasgo-aub-2024/txa]
    ok: none
    proc: [febrasgo-aub-2024/proc]
    cause: [febrasgo-aub-2024/cause]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sudden heavy uterine bleeding' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Heavy bleeding, pregnancy<br/>excluded"] --> un{"Unstable?"}
  un -->|yes| iv["Fluids, blood, tranexamic<br/>acid by vein"]
  un -->|no| oes{"Oestrogen<br/>allowed?"}
  oes -->|yes| coc["Combined hormonal pill;<br/>tranexamic acid"]
  oes -->|no| prog["Progestogen;<br/>tranexamic acid"]
  iv --> ok{"Controlled?"}
  coc --> ok
  prog --> ok
  ok -->|no| proc["Balloon or hysteroscopy;<br/>hysterectomy last"]
  ok -->|yes| cause["Find the cause;<br/>maintenance treatment"]
```

Point at a box to see the recommendation behind it.

Anti-inflammatory drugs are another option without hormones.
