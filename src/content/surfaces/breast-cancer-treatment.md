---
title: 'Breast cancer: treatment by stage'
license: nci-text
diagram:
  summary: 'Surgery, and medicines chosen by receptors.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Breast cancer' }]
  specialties: [Oncology, Gynaecology]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    st: none
    zero: [nci-breast/a]
    early: [nci-breast/b]
    adv: [nci-breast/c]
    cut: [nci-breast/b, nci-breast/c]
    rec: [nci-breast/d]
    hor: [nci-breast/d]
    her: [nci-breast/d]
    tri: [nci-breast/d]
    four: [nci-breast/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Breast cancer: treatment by stage' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Breast cancer: biopsy with<br/>ER, PR and HER2"] --> st{"Stage?"}
  st -->|0| zero["Remove the lump and radiation,<br/>or remove the breast"]
  st -->|early| early["Surgery first; medicines<br/>first when large"]
  st -->|locally advanced| adv["Medicines first"]
  adv --> cut["Surgery and<br/>radiation"]
  early --> rec{"Receptors?"}
  cut --> rec
  rec -->|hormone| hor["Hormone tablets<br/>for years"]
  rec -->|HER2| her["HER2 medicine"]
  rec -->|none| tri["Chemotherapy, for some<br/>with immunotherapy"]
  st -->|IV| four["Medicines by receptors; relief<br/>of symptoms"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. "For years" is general knowledge. See also [breast cancer during pregnancy](../breast-cancer-in-pregnancy/).
