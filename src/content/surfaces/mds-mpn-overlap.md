---
title: 'CMML and similar blood cancers'
license: nci-text
diagram:
  summary: 'Between too few and too many blood cells.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Chronic myelomonocytic leukemia' }]
  specialties: [Haematology, Oncology]
  systems: [Blood]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Older people]
  boxes:
    start: [nci-mdsmpn/e]
    test: [nci-mdsmpn/a]
    bcr: none
    cml: none
    type: [nci-mdsmpn/b, nci-mdsmpn/c, nci-mdsmpn/d]
    comp: [nci-mdsmpn/b]
    wat: [nci-mdsmpn/b]
    tr: [nci-mdsmpn/b]
    fit: [nci-mdsmpn/b]
    sct: [nci-mdsmpn/b]
    aty: [nci-mdsmpn/c]
    unc: [nci-mdsmpn/d]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'CMML and similar blood cancers' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Tired, bruises, large spleen, many<br/>monocytes for 3 months"] --> test["Smear, bone marrow,<br/>gene tests"]
  test --> bcr{"BCR-ABL<br/>gene?"}
  bcr -->|yes| cml["Chronic myeloid<br/>leukaemia"]
  bcr -->|no| type{"Which<br/>type?"}
  type -->|CMML| comp{"Complaints or<br/>many blasts?"}
  comp -->|no| wat["Watch"]
  comp -->|yes| fit{"Fit for a<br/>transplant?"}
  fit -->|yes| sct["Stem cell<br/>transplant"]
  fit -->|no| tr["Chemotherapy,<br/>transfusions"]
  type -->|atypical CML| aty["Chemotherapy,<br/>study"]
  type -->|not classified| unc["Treat infection, bleeding, anaemia;<br/>targeted medicine for some"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. The 3 months, the BCR-ABL test and the transfusions are general knowledge. See [chronic myeloid leukaemia](../chronic-myeloid-leukaemia/).
