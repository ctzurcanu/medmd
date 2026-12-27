---
title: 'Preventing harm in intensive care'
license: za-ndoh
diagram:
  summary: 'Clots, stress ulcers and feeding.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Intensive care' }]
  specialties: [Intensive care]
  systems: [Cardiovascular system, Digestive system]
  stages: [Prevention]
  patients: [Adults]
  boxes:
    start: [za-icu/p1]
    bl: [za-icu/p1]
    pump: [za-icu/p1]
    kid: [za-icu/p1]
    e20: [za-icu/p1]
    e40: [za-icu/p1]
    feed: [za-icu/p2, za-icu/p3]
    ppi: [za-icu/p2]
    stop: [za-icu/p2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Preventing harm in intensive care' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Seriously ill<br/>adult"] --> bl{"Bleeding or high<br/>risk of it?"}
  bl -->|yes| pump["Pumps or stockings<br/>against clots"]
  bl -->|no| kid{"eGFR under 30?"}
  kid -->|yes| e20["Enoxaparin<br/>20 mg a day"]
  kid -->|no| e40["Enoxaparin<br/>40 mg a day"]
  pump --> feed{"Tube feeding<br/>tolerated?"}
  e20 --> feed
  e40 --> feed
  feed -->|not yet| ppi["Pantoprazole; start feeding<br/>as soon as safe"]
  feed -->|yes| stop["Stop<br/>pantoprazole"]
  ppi --> feed
```

Point at a box to see the recommendation behind it.

Long use of pantoprazole raises the risk of pneumonia.
