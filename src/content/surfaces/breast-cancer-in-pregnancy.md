---
title: 'Breast cancer during pregnancy'
license: nci-text
diagram:
  summary: 'What can be done now and what waits until after birth.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Breast cancer' }]
  specialties: [Oncology, Obstetrics]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Pregnant women]
  boxes:
    start: [nci-breastpreg/a]
    ear: [nci-breastpreg/b, nci-breastpreg/e]
    adv: [nci-breastpreg/e]
    tri: [nci-breastpreg/c]
    sur: [nci-breastpreg/b]
    chem: [nci-breastpreg/c]
    wait: [nci-breastpreg/c]
    aft: [nci-breastpreg/d, nci-breastpreg/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Breast cancer during pregnancy' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Lump in the breast in pregnancy:<br/>ultrasound and biopsy"] --> ear{"Early stage?"}
  ear -->|no| adv["Plan with cancer and<br/>pregnancy teams"]
  ear -->|yes| sur["Surgery"]
  adv --> tri{"After the first<br/>trimester?"}
  sur --> tri
  tri -->|yes| chem["Chemotherapy if<br/>needed"]
  tri -->|no| wait["Wait with<br/>chemotherapy"]
  wait --> chem
  chem --> aft["After birth: radiation, hormone<br/>treatment, trastuzumab"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. No breastfeeding during these medicines.
