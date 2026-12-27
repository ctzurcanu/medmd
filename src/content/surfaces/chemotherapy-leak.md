---
title: 'Chemotherapy leaking into the skin'
license: za-ndoh
diagram:
  summary: 'Raise the limb and look for infection.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Extravasation' }]
  specialties: [Oncology]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-onc/x1]
    ill: [za-onc/x3]
    bs: [za-onc/x3]
    red: [za-onc/x2]
    sm: [za-onc/x2]
    ab: [za-onc/x2]
    ref: [za-onc/x1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Chemotherapy leaking into the skin' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Pain, redness or swelling at the drip:<br/>stop it, raise the limb"] --> ill{"Fever or<br/>unwell?"}
  ill -->|yes| bs["Blood cultures; treat as<br/>infection of the line"]
  ill -->|no| red{"Large, tender<br/>redness?"}
  red -->|no| sm["Usually settles<br/>by itself"]
  red -->|yes| ab["Clindamycin for<br/>5 days"]
  sm --> ref["Tell the cancer unit<br/>that gave it"]
  ab --> ref
  bs --> ref
```

Point at a box to see the recommendation behind it.

Some medicines destroy tissue and have their own antidotes; the unit decides. Stopping the drip is general knowledge, not taken from the part that was read.
