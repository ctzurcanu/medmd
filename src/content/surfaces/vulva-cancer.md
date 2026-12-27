---
title: 'Cancer of the vulva'
license: nci-text
diagram:
  summary: 'Itch or sore that stays: biopsy.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Vulvar cancer' }]
  specialties: [Oncology, Gynaecology]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Women]
  boxes:
    start: none
    bio: none
    st: none
    early: [nci-vulva/a]
    three: [nci-vulva/b]
    iva: [nci-vulva/c]
    ivb: [nci-vulva/d]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer of the vulva' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Itch, sore or lump on the<br/>vulva that does not go away"] --> bio["Biopsy"]
  bio --> st{"Stage?"}
  st -->|I–II| early["Remove it with a margin;<br/>check groin nodes"]
  st -->|III| three["Surgery with nodes and radiation,<br/>or radiation with chemotherapy"]
  st -->|IVA| iva["Radiation with chemotherapy,<br/>or large surgery"]
  st -->|IVB| ivb["Chemotherapy may be tried;<br/>care for symptoms"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
