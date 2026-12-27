---
title: 'Fast-growing lymphoma'
license: nci-text
diagram:
  summary: 'Diffuse large B-cell and Burkitt lymphoma.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Diffuse large B-cell lymphoma' }, { name: 'Burkitt lymphoma' }]
  specialties: [Oncology, Haematology]
  systems: [Blood, Lymphatic system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-nhl-aggressive/a]
    kind: [nci-nhl-aggressive/a]
    st: none
    one: [nci-nhl-aggressive/b]
    adv: [nci-nhl-aggressive/c]
    burk: [nci-nhl-aggressive/d]
    med: [nci-nhl-aggressive/e]
    ok: none
    rel: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fast-growing lymphoma' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Fast-growing lump, fever, sweats:<br/>biopsy, PET-CT"] --> kind{"Which<br/>kind?"}
  kind -->|diffuse large B-cell| st{"In one<br/>area?"}
  st -->|yes| one["R-CHOP, with or<br/>without radiation"]
  st -->|no| adv["Pola-R-CHP<br/>or R-CHOP"]
  kind -->|Burkitt| burk["Strong combination with rituximab,<br/>also into the spinal fluid"]
  kind -->|in the chest| med["R-EPOCH or<br/>R-CHOP"]
  one --> ok{"Gone?"}
  adv --> ok
  ok -->|no, or it returns| rel["CAR T cells or<br/>stem cell transplant"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. R-CHOP is rituximab, cyclophosphamide, doxorubicin, vincristine and prednisone; "pola" is polatuzumab vedotin, which takes the place of vincristine. The last box is general knowledge. Take care with [tumour lysis](../tumour-lysis/).
