---
title: 'Bladder cancer'
license: nci-text
diagram:
  summary: 'Is the muscle involved?'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Bladder cancer' }]
  specialties: [Oncology, Urology]
  systems: [Urinary system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-bladder/a]
    dep: [nci-bladder/a, nci-bladder/c]
    sup: [nci-bladder/a]
    stub: [nci-bladder/b]
    out: [nci-bladder/b]
    fol: [nci-bladder/a]
    spr: [nci-bladder/c, nci-bladder/e]
    fit: [nci-bladder/c, nci-bladder/d]
    cys: [nci-bladder/c]
    rad: [nci-bladder/d]
    iv: [nci-bladder/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bladder cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: bladder, label: Bladder, latin: 'vesica urinaria', select: ['ZA:Urinary bladder'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:start', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Tumour removed through<br/>the urethra"] --> dep{"Grown into<br/>the muscle?"}
  dep -->|no| sup["Chemotherapy or BCG<br/>into the bladder"]
  sup --> stub{"Keeps coming back<br/>or very wide?"}
  stub -->|yes| out["Removal of the bladder,<br/>in some people"]
  stub -->|no| fol["Regular<br/>check-ups"]
  dep -->|yes| spr{"Spread to other<br/>organs?"}
  spr -->|no| fit{"Fit for and wants<br/>surgery?"}
  fit -->|yes| cys["Removal of the bladder with<br/>chemo- or immunotherapy"]
  fit -->|no| rad["Radiation, with or<br/>without chemotherapy"]
  spr -->|yes| iv["Medicines: enfortumab vedotin with<br/>pembrolizumab, or chemotherapy"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. For the superficial kind in more detail see [early bladder cancer](../early-bladder-cancer/); for the first sign see [blood in the urine](../blood-in-urine/).
