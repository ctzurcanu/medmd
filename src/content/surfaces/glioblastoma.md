---
title: 'Glioblastoma'
license: cc-by-4.0
diagram:
  summary: 'From the first scan to treatment.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Glioblastoma' }]
  specialties: [Oncology, Neurosurgery]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    sei: [ca-gbm-2025/lev]
    op: [ca-gbm-2025/surg]
    lab: [ca-gbm-2025/mgmt]
    age: [ca-gbm-2025/stupp, ca-gbm-2025/old]
    full: [ca-gbm-2025/stupp]
    short: [ca-gbm-2025/old]
    six: [ca-gbm-2025/stupp, ca-gbm-2025/ttf]
    fu: [ca-gbm-2025/rec]
    pal: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Glioblastoma' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["New headache, weakness, change of character<br/>or first seizure: MRI"] --> sei["Swelling: dexamethasone; seizure<br/>medicine only after a seizure"]
  sei --> op["Surgery: as much<br/>as is safe"]
  op --> lab["IDH and<br/>MGMT test"]
  lab --> age{"70 or younger<br/>and fit?"}
  age -->|yes| full["6 weeks of radiotherapy<br/>with temozolomide"]
  age -->|no| short["3 weeks of radiotherapy, with<br/>temozolomide above all if methylated"]
  full --> six["Temozolomide 5 days of 28, six times;<br/>tumour treating fields possible"]
  short --> six
  six --> fu["MRI every 2–3 months; if it returns,<br/>meeting of specialists"]
  age -->|very weak| pal["Care for<br/>comfort"]
```

Point at a box to see the recommendation behind it.

Signs, dexamethasone, IDH, MRI times and care for comfort are general knowledge.
