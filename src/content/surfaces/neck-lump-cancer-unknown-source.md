---
title: 'Cancer in a neck lump, source unknown'
license: nci-text
diagram:
  summary: 'How the search goes.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Neoplasms, unknown primary' }, { name: 'Head and neck neoplasms' }]
  specialties: [Oncology, Otorhinolaryngology]
  systems: [Digestive system, Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    needle: [nci-occult-neck/a]
    sq: [nci-occult-neck/a]
    oth: none
    search: [nci-occult-neck/b]
    ton: [nci-occult-neck/c]
    found: [nci-occult-neck/c]
    treat: none
    both: [nci-occult-neck/d]
    fu: [nci-occult-neck/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer in a neck lump, source unknown' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Neck lump for more<br/>than 3 weeks"] --> needle["ENT examination and<br/>needle biopsy"]
  needle --> sq{"Squamous<br/>cancer cells?"}
  sq -->|no| oth["Lymphoma, thyroid, infection:<br/>other tests"]
  sq -->|yes| search["HPV and EBV test, PET-CT,<br/>look down the throat"]
  search -->|nothing seen| ton["Remove tonsils<br/>and test them"]
  ton --> found{"Source<br/>found?"}
  found -->|yes| treat["Treat that<br/>cancer"]
  found -->|no| both["Neck surgery, radiation<br/>or both"]
  both --> fu["Regular checks; the source<br/>may appear later"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. The 3 weeks and other causes are general knowledge. HPV points to the tonsils, EBV to the nasopharynx.
