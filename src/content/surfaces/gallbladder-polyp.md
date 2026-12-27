---
title: 'A polyp in the gallbladder'
license: cc-by-4.0
diagram:
  summary: 'Size and risk decide.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Gallbladder polyp' }]
  specialties: [Gastroenterology, Surgery, Radiology]
  systems: [Digestive system]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    start: [gbpolyp-2021/us]
    ten: [gbpolyp-2021/ten, gbpolyp-2021/sym]
    op: [gbpolyp-2021/ten]
    six: [gbpolyp-2021/risk, gbpolyp-2021/fu]
    r1: [gbpolyp-2021/risk]
    r2: [gbpolyp-2021/no]
    no: [gbpolyp-2021/no]
    fu: [gbpolyp-2021/fu]
    gr: [gbpolyp-2021/grow]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A polyp in the gallbladder' }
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
  start["Polyp seen on<br/>ultrasound"] --> ten{"10 mm or more,<br/>or symptoms?"}
  ten -->|yes| op["Take out the<br/>gallbladder"]
  ten -->|no| six{"6–9 mm?"}
  six -->|yes| r1{"Risk factor?"}
  six -->|smaller| r2{"Risk factor?"}
  r1 -->|yes| op
  r1 -->|no| fu["Ultrasound at 6 months,<br/>1 and 2 years"]
  r2 -->|yes| fu
  r2 -->|no| no["No follow-up"]
  fu --> gr{"Grows to 10 mm?"}
  gr -->|yes| op
  gr -->|no| no
```

Point at a box to see the recommendation behind it.

Risk factors: over 60 years, primary sclerosing cholangitis, Asian ethnicity, or a polyp with a flat base.
