---
title: 'Low platelets'
license: za-ndoh
diagram:
  summary: 'Harmless count or emergency?'
  topic: Blood
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Immune thrombocytopenia' }, { name: 'Thrombotic thrombocytopenic purpura' }]
  specialties: [Haematology, Emergency medicine]
  systems: [Blood, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-blood/i1]
    frag: [za-blood/t1]
    ttp: [za-blood/t1, za-blood/t2]
    bl: [za-blood/i4]
    big: [za-blood/i4]
    n: [za-blood/i2]
    w: [za-blood/i2]
    pr: [za-blood/i3]
    ref: [za-blood/i5]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Low platelets' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spleen, label: Spleen, latin: 'splen', select: ['ZA:Spleen'], around: [skeletal, digestive] }
links:
  - { from: 'box:start', to: spleen, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Low platelets: blood smear,<br/>medicines, HIV test"] --> frag{"Broken red cells<br/>and anaemia?"}
  frag -->|yes| ttp["Emergency (TTP): haematologist,<br/>plasma; no platelets"]
  frag -->|no| bl{"Dangerous<br/>bleeding?"}
  bl -->|yes| big["Platelets and methyl-<br/>prednisolone 1 g"]
  bl -->|no| n{"Under<br/>30 × 10⁹/l?"}
  n -->|no| w["Watch"]
  n -->|yes| pr["Prednisone 1 mg/kg<br/>a day"]
  pr -->|no answer| ref["Haematologist"]
```

Point at a box to see the recommendation behind it.

Other causes, such as liver disease, sepsis and cancer of the blood, are found by the smear and other tests.
