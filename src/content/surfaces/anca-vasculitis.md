---
title: 'ANCA-associated vasculitis (GPA and MPA)'
license: cc-by-nc-4.0
diagram:
  summary: 'Inducing remission and keeping it.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Granulomatosis with polyangiitis' }, { name: 'Microscopic polyangiitis' }]
  specialties: [Rheumatology, Nephrology]
  systems: [Immune system, Urinary system, Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [bsr-aav-2025/serious]
    threat: [bsr-aav-2025/serious]
    mild: [bsr-aav-2025/mtx, bsr-aav-2025/gclo]
    new: [bsr-aav-2025/ind, bsr-aav-2025/rel]
    rtx: [bsr-aav-2025/rel]
    ind: [bsr-aav-2025/ind, bsr-aav-2025/both]
    ster: [bsr-aav-2025/gchi, bsr-aav-2025/ava]
    kid: [bsr-aav-2025/plex]
    plex: [bsr-aav-2025/plex]
    rem: none
    main: [bsr-aav-2025/main, bsr-aav-2025/alt]
    dur: [bsr-aav-2025/dur]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'ANCA-associated vasculitis (GPA and MPA)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:kid', to: kidneys, type: shown-on-body }
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Active GPA or MPA"] --> threat{"Life or organ<br/>threatened?"}
  threat -->|no| mild["Methotrexate or mycophenolate may<br/>do; prednisolone 0.5 mg/kg"]
  threat -->|yes| new{"New or relapse?"}
  new -->|new| ind["Rituximab or cyclophosphamide,<br/>or both"]
  new -->|relapse| rtx["Rituximab<br/>preferred"]
  ind --> ster["Prednisolone 1 mg/kg, max 75 mg,<br/>then taper; consider avacopan"]
  rtx --> ster
  ster --> kid{"Creatinine<br/>above 300?"}
  kid -->|yes| plex["Consider<br/>plasmapheresis"]
  kid -->|no| rem["Remission"]
  plex --> rem
  mild --> rem
  rem --> main["Rituximab every<br/>4 to 6 months"]
  main --> dur["For 24 to<br/>48 months"]
```

Point at a box to see the recommendation behind it.

Azathioprine or methotrexate can replace rituximab in maintenance. EGPA is not covered by this diagram.
