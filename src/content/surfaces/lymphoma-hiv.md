---
title: 'Lymphoma in a person with HIV'
license: nci-text
diagram:
  summary: 'Treat both together.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Lymphoma, AIDS-related' }]
  specialties: [Haematology, Infectious diseases]
  systems: [Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-aids-lymphoma/a]
    test: [nci-aids-lymphoma/b]
    art: [nci-aids-lymphoma/e]
    where: [nci-aids-lymphoma/c, nci-aids-lymphoma/g]
    brain: [nci-aids-lymphoma/g]
    body: [nci-aids-lymphoma/c]
    spin: [nci-aids-lymphoma/d]
    ans: [nci-aids-lymphoma/c, nci-aids-lymphoma/f]
    fu: none
    high: [nci-aids-lymphoma/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Lymphoma in a person with HIV' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["HIV with fever, night sweats, weight<br/>loss or swollen nodes"] --> test["Biopsy of a node; hepatitis B and C,<br/>PET-CT, exclude tuberculosis"]
  test --> art["HIV treatment: begin<br/>or go on"]
  art --> where{"Only in<br/>the brain?"}
  where -->|yes| brain["Chemotherapy with methotrexate<br/>if possible, or radiation"]
  where -->|no| body["Combined chemotherapy,<br/>often with rituximab"]
  body --> spin["Some types: also into<br/>the spinal fluid"]
  spin --> ans{"Good<br/>answer?"}
  ans -->|yes| fu["Checks; prevent<br/>infections"]
  ans -->|no| high["High doses with<br/>stem cells"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Excluding tuberculosis, going on with HIV treatment, methotrexate and preventing infections are general knowledge; the page names radiation for the brain.
