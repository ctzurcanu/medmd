---
title: 'Rhabdomyosarcoma'
license: nci-text
diagram:
  summary: 'Muscle cancer in children: the place decides.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Rhabdomyosarcoma' }]
  specialties: [Oncology, Paediatrics]
  systems: [Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: [nci-rhabdo/a]
    bio: [nci-rhabdo/b]
    spr: [nci-rhabdo/c]
    place: [nci-rhabdo/d]
    limb: [nci-rhabdo/e]
    head: [nci-rhabdo/f]
    far: [nci-rhabdo/g]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Rhabdomyosarcoma' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Lump that keeps growing, bulging<br/>eye or unusual bleeding"] --> bio["Biopsy and<br/>scans"]
  bio --> spr{"Spread?"}
  spr -->|yes| far["Chemotherapy, then radiation<br/>or surgery; also on the spread"]
  spr -->|no| place{"Where?"}
  place -->|arm or leg| limb["Chemotherapy, then surgery,<br/>perhaps radiation"]
  place -->|"head and neck, bladder<br/>or prostate"| head["Chemotherapy and radiation;<br/>surgery only if needed"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
