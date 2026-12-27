---
title: 'Gallstones'
license: cc-by-4.0
diagram:
  summary: 'Leave them, take them out, or look in the duct.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Gallstones' }]
  specialties: [Gastroenterology, Surgery, General practice]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [jsge-gallstones-2021/us]
    duct: [jsge-gallstones-2021/duct]
    fev: [jsge-gallstones-2021/chol]
    ercp: [jsge-gallstones-2021/chol]
    mr: [jsge-gallstones-2021/duct]
    sy: [jsge-gallstones-2021/as, jsge-gallstones-2021/lap]
    lap: [jsge-gallstones-2021/lap]
    w: [jsge-gallstones-2021/as]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Gallstones' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gallbladder, label: Gallbladder, latin: 'vesica biliaris', select: ['ZA:Gallbladder'], around: [skeletal, digestive] }
links:
  - { from: 'box:start', to: gallbladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Gallstones on<br/>ultrasound"] --> duct{"Jaundice, wide duct or<br/>high liver tests?"}
  duct -->|yes| fev{"Fever too?"}
  fev -->|yes| ercp["Cholangitis:<br/>ERCP"]
  fev -->|no| mr["MRCP; endoscopic ultrasound<br/>if unclear"]
  duct -->|no| sy{"Attacks of pain?"}
  sy -->|yes| lap["Take out the gallbladder<br/>by keyhole"]
  sy -->|no| w["Leave; check<br/>now and then"]
```

Point at a box to see the recommendation behind it.

An inflamed gallbladder is in [acute cholecystitis](../acute-cholecystitis/).
