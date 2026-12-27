---
title: 'Cancer of the larynx'
license: nci-text
diagram:
  summary: 'Treating and keeping the voice where possible.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Laryngeal cancer' }]
  specialties: [Oncology, Otorhinolaryngology]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-larynx/a]
    st: [nci-larynx/b, nci-larynx/c]
    early: [nci-larynx/b]
    far: [nci-larynx/f]
    imm: [nci-larynx/f]
    sub: [nci-larynx/e]
    rem: [nci-larynx/e]
    crt: [nci-larynx/c]
    left: [nci-larynx/c]
    tot: [nci-larynx/c, nci-larynx/d]
    ok: [nci-larynx/c]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer of the larynx' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: trachea, label: Windpipe, latin: 'trachea', select: ['LOCAL:male:trachea'], view: front }
links:
  - { from: 'box:sub', to: trachea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Hoarse for weeks, lump in the neck:<br/>look at the larynx"] --> st{"Cancer: early<br/>stage (I, II)?"}
  st -->|yes| early["Radiation, laser or<br/>partial removal"]
  st -->|no| far{"Spread to distant<br/>organs?"}
  far -->|yes| imm["Medicines, radiation<br/>for relief"]
  far -->|no| sub{"Below the vocal<br/>cords?"}
  sub -->|yes| rem["Remove larynx and<br/>thyroid, radiation"]
  sub -->|no| crt["Chemotherapy<br/>with radiation"]
  crt --> left{"Cancer left?"}
  left -->|yes| tot["Remove the<br/>larynx"]
  left -->|no| ok["Regular<br/>check-ups"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Removal of the larynx straight away is also an option in stages III and IV.
