---
title: 'Rheumatoid arthritis: first treatment'
license: za-ndoh
diagram:
  summary: 'Early methotrexate prevents damage.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Rheumatoid arthritis' }]
  specialties: [Rheumatology, General practice]
  systems: [Musculoskeletal system, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-msk/r1]
    sus: [za-msk/r1]
    oth: none
    mtx: [za-msk/r2, za-msk/r4]
    c: [za-msk/r3]
    add: [za-msk/r3]
    go: [za-msk/r4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Rheumatoid arthritis: first treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Swollen joints"] --> sus{"3 or more areas, stiff over 1 hour<br/>in the morning?"}
  sus -->|no| oth["Other causes"]
  sus -->|yes, refer| mtx["Methotrexate once a week with folic acid;<br/>short course of prednisone"]
  mtx --> c{"Good answer<br/>after 3 months?"}
  c -->|no| add["Add another DMARD"]
  c -->|yes| go["Stop prednisone by<br/>3–6 months"]
```

Point at a box to see the recommendation behind it.

Methotrexate is taken once a week, never daily, and not in pregnancy. For disease that resists treatment see [difficult rheumatoid arthritis](../rheumatoid-arthritis-difficult/).
