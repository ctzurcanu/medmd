---
title: 'Acute myeloid leukaemia in children'
license: nci-text
diagram:
  summary: 'Down syndrome and the promyelocytic kind have their own plans.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Acute myeloid leukaemia' }]
  specialties: [Oncology, Haematology, Paediatrics]
  systems: [Blood]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: none
    apl: [nci-child-aml/e]
    atra: [nci-child-aml/e]
    down: [nci-child-aml/c, nci-child-aml/d]
    tam: [nci-child-aml/d]
    dsaml: [nci-child-aml/c]
    ind: [nci-child-aml/a]
    cons: [nci-child-aml/b]
    rel: [nci-child-aml/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Acute myeloid leukaemia in children' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Acute myeloid leukaemia<br/>in a child"] --> apl{"Promyelocytic<br/>kind?"}
  apl -->|yes| atra["Tretinoin with<br/>arsenic trioxide"]
  apl -->|no| down{"Down<br/>syndrome?"}
  down -->|"newborn, passing form"| tam["Often goes away alone;<br/>support, sometimes chemotherapy"]
  down -->|4 or younger| dsaml["Its own chemotherapy plan"]
  down -->|no, or older than 4| ind["Strong chemotherapy, also into the<br/>spinal fluid; gemtuzumab ozogamicin"]
  ind --> cons["Chemotherapy, donor transplant<br/>or FLT3 medicine"]
  cons -->|it returns| rel["Chemotherapy, gemtuzumab,<br/>transplant"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
