---
title: 'Cancer of the throat (tonsil, base of the tongue)'
license: nci-text
diagram:
  summary: 'HPV test, stage, treatment.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Oropharyngeal cancer' }]
  specialties: [Oncology, Otorhinolaryngology]
  systems: [Digestive system, Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-throat/a]
    hpv: [nci-throat/b]
    st: [nci-throat/c, nci-throat/d, nci-throat/e]
    e1: [nci-throat/c]
    chem: [nci-throat/d]
    crt: [nci-throat/d]
    rt: [nci-throat/d]
    far: [nci-throat/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer of the throat (tonsil, base of the tongue)' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Lump in the neck or sore throat<br/>that stays: examine, biopsy"] --> hpv["Test the tissue<br/>for HPV"]
  hpv --> st{"Stage?"}
  st -->|I or II| e1["Radiation or<br/>surgery"]
  st -->|III or local IV| chem{"Can have<br/>chemotherapy?"}
  chem -->|yes| crt["Radiation with<br/>chemotherapy"]
  chem -->|no| rt["Radiation<br/>alone"]
  st -->|distant spread or return| far["Medicines, radiation<br/>or surgery"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. HPV vaccination prevents most of these infections (general knowledge).
