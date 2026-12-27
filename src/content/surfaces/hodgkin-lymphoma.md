---
title: 'Hodgkin lymphoma'
license: nci-text
diagram:
  summary: 'Three groups, three plans.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hodgkin lymphoma' }]
  specialties: [Oncology, Haematology]
  systems: [Immune system, Blood]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-hodgkin/a]
    adv: [nci-hodgkin/b, nci-hodgkin/d]
    ad: [nci-hodgkin/d]
    rf: [nci-hodgkin/c]
    fav: [nci-hodgkin/b]
    unf: [nci-hodgkin/c]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Hodgkin lymphoma' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Swollen node for weeks:<br/>biopsy, PET-CT"] --> adv{"Stage III or IV?"}
  adv -->|yes| ad["Combination chemotherapy with nivolumab<br/>or brentuximab in some"]
  adv -->|no| rf{"Large mass, organ involved, 3 areas,<br/>high ESR, fever or weight loss?"}
  rf -->|no| fav["Short chemotherapy, with or<br/>without radiation"]
  rf -->|yes| unf["More chemotherapy, with or<br/>without radiation"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
