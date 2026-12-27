---
title: 'Vitiligo: white patches'
license: cc-by-4.0
diagram:
  summary: 'Stop the spread, then bring colour back.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Vitiligo' }]
  specialties: [Dermatology]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    fast: [sbd-vitiligo-2020/mini]
    mini: [sbd-vitiligo-2020/mini]
    big: [sbd-vitiligo-2020/light]
    light: [sbd-vitiligo-2020/light]
    cream: [sbd-vitiligo-2020/ster, sbd-vitiligo-2020/tac]
    ok: none
    keep: none
    surg: [sbd-vitiligo-2020/surg]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Vitiligo: white patches' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["White patches with a clear<br/>edge; check the thyroid"] --> fast{"Spreading<br/>fast?"}
  fast -->|yes| mini["Dexamethasone 2 days a week,<br/>with light treatment"]
  fast -->|no| big{"More than 5–10%<br/>of the skin?"}
  big -->|yes| light["Narrow-band UVB,<br/>for months"]
  big -->|no| cream["Steroid cream; on the<br/>face tacrolimus"]
  mini --> ok{"Colour<br/>returns?"}
  light --> ok
  cream --> ok
  ok -->|yes| keep["Go on; sunscreen<br/>on white skin"]
  ok -->|no, stable for a year| surg["Skin transplant,<br/>or cover"]
```

Point at a box to see the recommendation behind it.

Newer creams (ruxolitinib) came after this text. Thyroid check, sunscreen and one stable year are general knowledge.
