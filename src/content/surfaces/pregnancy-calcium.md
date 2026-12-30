---
title: 'Calcium to reduce pre-eclampsia risk'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When low dietary intake supports calcium supplementation and how to schedule it alongside iron.'
  topic: 'Pregnancy and newborn'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Pre-eclampsia' }, { name: 'Calcium deficiency' }]
  specialties: [Obstetrics, Nutrition]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Pregnant women]
  boxes:
    start: [who-maternal-2025/calcium-before, who-maternal-2025/calcium-pregnancy]
    timing: [who-maternal-2025/calcium-before]
    research: [who-maternal-2025/calcium-before]
    intake: [who-maternal-2025/calcium-pregnancy]
    other: [who-maternal-2025/calcium-pregnancy]
    offer: [who-maternal-2025/calcium-pregnancy]
    divide: [who-maternal-2025/calcium-timing]
    check: [who-maternal-2025/calcium-timing]
    separate: [who-maternal-2025/calcium-timing]
    routine: [who-maternal-2025/calcium-timing]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Calcium to reduce pre-eclampsia risk' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Considering calcium specifically<br/>to prevent pre-eclampsia"] --> timing{"Pregnant now?"}
  timing -->|no| research(["Preconception use for this purpose<br/>only in rigorous research"])
  timing -->|yes| intake{"Low dietary calcium<br/>in this population?"}
  intake -->|no| other(["No population indication<br/>under this recommendation"])
  intake -->|yes| offer["Offer 1.5–2 g elemental calcium<br/>by mouth each day"]
  offer --> divide["Consider three doses<br/>with meals"]
  divide --> check{"Also taking iron?"}
  check -->|yes| separate(["Separate iron and calcium<br/>by several hours"])
  check -->|no| routine(["Review the schedule<br/>at antenatal visits"])
```

The recommended amount refers to elemental calcium. WHO identifies the first antenatal contact as a possible starting point. Evidence has not established the optimal start date.
