---
title: 'Breast cancer in men'
license: nci-text
diagram:
  summary: 'A lump under the nipple needs a test.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Breast neoplasms, male' }]
  specialties: [Oncology, General practice]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Men]
  boxes:
    start: [nci-male-breast/a]
    soft: none
    gyn: none
    bio: [nci-male-breast/b]
    can: [nci-male-breast/b]
    no2: none
    rec: [nci-male-breast/c, nci-male-breast/d]
    op: [nci-male-breast/e]
    hor: [nci-male-breast/c, nci-male-breast/e]
    far: [nci-male-breast/e, nci-male-breast/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Breast cancer in men' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Man with a lump or change<br/>of the breast"] --> soft{"Soft, both sides,<br/>under the nipple?"}
  soft -->|yes| gyn["Often gynaecomastia: medicines,<br/>hormones, liver; if unsure, scan"]
  soft -->|"no, hard or one side"| bio["Mammogram, ultrasound,<br/>core biopsy"]
  bio --> can{"Cancer?"}
  can -->|no| no2["Explain,<br/>look again"]
  can -->|yes| rec["Hormone receptors, HER2,<br/>gene test for all"]
  rec --> op["Mostly removal of the breast<br/>and a check of lymph nodes"]
  op --> hor["Tamoxifen for years; chemotherapy,<br/>radiation as in women"]
  rec -->|distant spread| far["Medicines to slow it<br/>and relieve"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Gynaecomastia and tamoxifen are general knowledge. See [breast cancer treatment](../breast-cancer-treatment/).
