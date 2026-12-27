---
title: 'Starting labour'
license: za-ndoh
diagram:
  summary: 'The cervix and an earlier caesarean decide.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Induction of labour' }]
  specialties: [Obstetrics]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Pregnant women]
  boxes:
    start: none
    cs: [za-obs/i3]
    bal: [za-obs/i3]
    bi: [za-obs/i1, za-obs/i2]
    oxy: [za-obs/i1]
    pro: [za-obs/i2]
    mon: [za-obs/i3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Starting labour' }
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
  start["Labour is to be started"] --> cs{"Earlier<br/>caesarean?"}
  cs -->|yes| bal["No misoprostol or prostaglandin;<br/>senior decision"]
  cs -->|no| bi{"Bishop score<br/>7 or more?"}
  bi -->|yes| oxy["Break the waters; oxytocin<br/>after 2 hours"]
  bi -->|no| pro["Balloon with dinoprostone<br/>or misoprostol"]
  oxy --> mon["Monitor the baby; never oxytocin<br/>with misoprostol"]
  pro --> mon
```

Point at a box to see the recommendation behind it.

Reasons to start labour include a pregnancy of 41 weeks: see [pregnancy care week by week](../pregnancy-visits/).
