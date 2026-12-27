---
title: 'Granulomatous mastitis'
license: cc-by-4.0
diagram:
  summary: 'A breast lump that looks like cancer or infection, but is neither.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Granulomatous mastitis' }]
  specialties: [Gynaecology, Surgery]
  systems: [Reproductive system, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Women]
  boxes:
    start: none
    bio: [gm-2022/bio, gm-2022/tb]
    canc: [gm-2022/bio]
    onc: none
    tb: [gm-2022/tb]
    ttb: [gm-2022/tb]
    abs: [gm-2022/abs]
    dr: [gm-2022/abs]
    ster: [gm-2022/ster, gm-2022/prl]
    ok: none
    slow: none
    mtx: [gm-2022/mtx]
    surg: [gm-2022/surg]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Granulomatous mastitis' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Hard, painful lump in the breast, often within<br/>years after a pregnancy"] --> bio["Ultrasound and core biopsy, with<br/>tests for tuberculosis"]
  bio --> canc{"Cancer?"}
  canc -->|yes| onc["Breast<br/>cancer care"]
  canc -->|no| tb{"Tuberculosis<br/>or bacteria?"}
  tb -->|yes| ttb["Treat the<br/>infection"]
  tb -->|no| abs{"Abscess?"}
  abs -->|yes| dr["Drain with<br/>a needle"]
  abs -->|no| ster["Steroid, as cream, injection<br/>or tablets; check prolactin"]
  dr --> ster
  ster --> ok{"Better after<br/>some weeks?"}
  ok -->|yes| slow["Lower slowly;<br/>it can return"]
  ok -->|no| mtx["Methotrexate weekly with folic acid;<br/>safe contraception"]
  mtx -->|still active| surg["Think of<br/>surgery"]
```

Point at a box to see the recommendation behind it.

First signs, cream and contraception are general knowledge. Mild disease may also heal by itself.
