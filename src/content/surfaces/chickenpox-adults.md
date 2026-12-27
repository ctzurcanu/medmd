---
title: 'Chickenpox in adults'
license: za-ndoh
diagram:
  summary: 'Who needs aciclovir.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chickenpox' }]
  specialties: [Infectious diseases, General practice]
  systems: [Skin, Immune system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-inf/v1]
    risk: [za-inf/v1]
    iv: [za-inf/v2]
    po: [za-inf/v2]
    inf: [za-inf/v3]
    ab: [za-inf/v3]
    w: [za-inf/v1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Chickenpox in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Chickenpox in<br/>an adult"] --> risk{"Pneumonia, pregnant, confused,<br/>or weak immune system?"}
  risk -->|yes| iv["Aciclovir<br/>by vein"]
  iv --> po["Tablets when better,<br/>7 days in all"]
  risk -->|no| inf{"Spots infected?"}
  inf -->|yes| ab["Flucloxacillin or<br/>cefalexin, 5 days"]
  inf -->|no| w["Relief of itch;<br/>watch breathing"]
```

Point at a box to see the recommendation behind it.

Stay with aciclovir by vein when the nervous system is involved. After contact see [chickenpox contact](../chickenpox-contact/).
