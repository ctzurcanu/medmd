---
title: 'NUT carcinoma'
license: nci-text
diagram:
  summary: 'Very rare, very fast, in the middle of the body.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'NUT carcinoma' }]
  specialties: [Oncology]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adolescents, Adults]
  boxes:
    start: [nci-nut/a]
    test: [nci-nut/b]
    nut: [nci-nut/b]
    oth: none
    rem: [nci-nut/c]
    op: [nci-nut/c]
    che: [nci-nut/c]
    rad: [nci-nut/c]
    fu: [nci-nut/d]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'NUT carcinoma' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Fast growing tumour in head, neck or<br/>chest, in a young non-smoker"] --> test["Biopsy: ask for<br/>the NUT protein test"]
  test --> nut{"NUT<br/>positive?"}
  nut -->|no| oth["Another<br/>cancer"]
  nut -->|yes| rem{"Can it be<br/>removed?"}
  rem -->|yes| op["Surgery at once, then radiation<br/>with chemotherapy"]
  rem -->|no| che["Chemotherapy, such<br/>as cisplatin"]
  che --> rad["Radiation; ask<br/>for a study"]
  op --> fu["Scans often; relief of<br/>symptoms from the start"]
  rad --> fu
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Who to think of and the name of the test are general knowledge.
