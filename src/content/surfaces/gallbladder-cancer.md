---
title: 'Gallbladder cancer'
license: nci-text
diagram:
  summary: 'Often found by chance after removal.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Gallbladder cancer' }]
  specialties: [Oncology, Gastroenterology]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    cut: [nci-gallbladder/a, nci-gallbladder/b]
    op: [nci-gallbladder/a]
    add: [nci-gallbladder/a]
    jau: [nci-gallbladder/b]
    open: [nci-gallbladder/b]
    chem: [nci-gallbladder/b]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Gallbladder cancer' }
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
  start["Gallbladder cancer on a scan or<br/>found after gallbladder removal"] --> cut{"Can all of it<br/>be removed?"}
  cut -->|yes| op["Remove gallbladder, part of<br/>the liver and lymph nodes"]
  op --> add["Radiation or chemotherapy<br/>for some"]
  cut -->|no| jau{"Jaundice?"}
  jau -->|yes| open["Open the bile duct<br/>with a tube"]
  jau -->|no| chem["Chemotherapy;<br/>ask for a trial"]
  open --> chem
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. For polyps see [gallbladder polyp](../gallbladder-polyp/).
