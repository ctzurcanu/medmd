---
title: 'Genital ulcer that does not heal'
license: za-ndoh
diagram:
  summary: 'Tests, and when to take a biopsy.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Genital ulcer' }]
  specialties: [Infectious diseases, Dermatology]
  systems: [Reproductive system, Skin]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-sti/a, za-sti/e]
    gl: [za-sti/h]
    dox: [za-sti/h]
    res: [za-sti/e]
    sy: [za-sti/e]
    he: [za-sti/g]
    none: [za-sti/f]
    fu: [za-sti/c]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Genital ulcer that does not heal' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Ulcer 7 days after treatment:<br/>swab and syphilis test"] --> gl{"Swollen groin<br/>gland?"}
  gl -->|yes| dox["Doxycycline 21 days;<br/>draw off pus"]
  gl -->|no| res{"Result?"}
  res -->|syphilis| sy["Penicillin, if not<br/>yet given"]
  res -->|herpes, often| he["Aciclovir every day,<br/>review yearly"]
  res -->|nothing found| none["Biopsy: cancer<br/>possible"]
  sy --> fu["Treat partners"]
```

Point at a box to see the recommendation behind it.

"Often" means four or more attacks a year. See [genital herpes](../genital-herpes-treatment/) and [syphilis](../syphilis-treatment/).
