---
title: 'Swollen face and arms from a blocked chest vein'
license: za-ndoh
diagram:
  summary: 'First steps in superior vena cava syndrome.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Superior vena cava syndrome' }]
  specialties: [Oncology, Emergency medicine]
  systems: [Cardiovascular system, Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-onc/v1]
    sup: [za-onc/v2]
    line: [za-onc/v1]
    cl: [za-onc/v1]
    tis: [za-onc/v3]
    spec: [za-onc/v2, za-onc/v3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Swollen face and arms from a blocked chest vein' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Swollen face and arms, short of<br/>breath, wide veins on the chest"] --> sup["Head up, oxygen,<br/>normal fluids"]
  sup --> line{"Central line<br/>in place?"}
  line -->|yes| cl["Clot at the line<br/>possible"]
  line -->|no| tis["Refer for a<br/>tissue sample"]
  cl --> spec["Specialist decides on<br/>treatment and steroids"]
  tis --> spec
```

Point at a box to see the recommendation behind it.

Steroids before the sample can hide the diagnosis of a lymphoma (general knowledge).
