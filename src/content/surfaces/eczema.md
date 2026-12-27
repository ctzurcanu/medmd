---
title: 'Atopic eczema'
license: za-ndoh
diagram:
  summary: 'Emollient always, steroid cream for flares.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Atopic eczema' }]
  specialties: [Dermatology, General practice]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-derm/e1]
    inf: [za-derm/e4]
    abx: [za-derm/e4]
    ar: [za-derm/e2, za-derm/e3]
    mi: [za-derm/e2]
    mo: [za-derm/e3]
    bet: [za-derm/e5]
    sp: [za-derm/e5]
    keep: [za-derm/e1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Atopic eczema' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Itchy eczema: emollient<br/>every day"] --> inf{"Crusts, pus or<br/>small blisters?"}
  inf -->|yes| abx["Flucloxacillin; for herpes<br/>aciclovir"]
  inf -->|no| ar{"More than 5% of<br/>the skin?"}
  abx --> ar
  ar -->|no| mi["Hydrocortisone 1%"]
  ar -->|yes| mo["Betamethasone 0.1%<br/>for 7 days"]
  mi --> bet{"Better?"}
  mo --> bet
  bet -->|yes| keep["Go on with<br/>the emollient"]
  bet -->|no| sp["Skin specialist"]
```

Point at a box to see the recommendation behind it.

The hand with the fingers is about 1% of the skin. Strong steroid creams are not for the face.
