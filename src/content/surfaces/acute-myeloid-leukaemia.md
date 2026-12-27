---
title: 'Acute myeloid leukaemia'
license: nci-text
diagram:
  summary: 'First find the kind that must be treated at once.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Acute myeloid leukaemia' }, { name: 'Acute promyelocytic leukaemia' }]
  specialties: [Oncology, Haematology]
  systems: [Blood]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-aml/a]
    apl: [nci-aml/b]
    atra: [nci-aml/b]
    fit: [nci-aml/c, nci-aml/d]
    int: [nci-aml/c]
    gen: [nci-aml/d]
    rem: [nci-aml/e]
    con: [nci-aml/e]
    rel: [nci-aml/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Acute myeloid leukaemia' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Blasts in the blood:<br/>marrow and gene tests"] --> apl{"Promyelocytic<br/>kind?"}
  apl -->|yes| atra["ATRA with arsenic trioxide<br/>or chemotherapy"]
  apl -->|no| fit{"Fit for strong<br/>chemotherapy?"}
  fit -->|yes| int["Cytarabine combination; add<br/>a FLT3 medicine if changed"]
  fit -->|no| gen["Azacitidine or decitabine,<br/>often with venetoclax"]
  int --> rem{"Remission?"}
  gen --> rem
  rem -->|yes| con["More chemotherapy or<br/>stem cell transplant"]
  rem -->|no, or returns| rel["Targeted medicines, donor<br/>stem cells, trials"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. The promyelocytic kind can bleed fatally within days, so ATRA starts on suspicion (general knowledge).
