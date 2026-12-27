---
title: 'Merkel cell carcinoma'
license: nci-text
diagram:
  summary: 'A fast-growing painless skin lump.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Merkel cell carcinoma' }]
  specialties: [Oncology, Dermatology]
  systems: [Skin]
  stages: [Diagnosis, Treatment]
  patients: [Older people, Adults]
  boxes:
    start: [nci-merkel/a]
    bio: none
    st: none
    early: [nci-merkel/b]
    node: [nci-merkel/c]
    cut: [nci-merkel/c]
    four: [nci-merkel/d]
    rel: [nci-merkel/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Merkel cell carcinoma' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Firm red or violet lump<br/>that grows in weeks"] --> bio["Biopsy and check<br/>of lymph nodes"]
  bio --> st{"Spread?"}
  st -->|no| early["Wide removal<br/>and radiation"]
  st -->|lymph nodes| node{"Can it be<br/>removed?"}
  node -->|yes| cut["Surgery and<br/>radiation"]
  node -->|no| four["Avelumab, pembrolizumab<br/>or retifanlimab"]
  st -->|other organs| four
  early -->|it returns| rel["Wider surgery, radiation,<br/>immunotherapy"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. When lymph nodes cannot be removed, the source names pembrolizumab.
