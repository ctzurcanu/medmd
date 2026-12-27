---
title: 'Acute lymphoblastic leukaemia in children'
license: nci-text
diagram:
  summary: 'Risk group, then three phases.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Acute lymphoblastic leukaemia' }]
  specialties: [Oncology, Haematology, Paediatrics]
  systems: [Blood]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: none
    risk: [nci-child-all/a]
    std: [nci-child-all/b]
    high: [nci-child-all/b]
    vhigh: [nci-child-all/b, nci-child-all/d]
    cns: [nci-child-all/c]
    resp: [nci-child-all/a]
    main: [nci-child-all/b]
    rel: [nci-child-all/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Acute lymphoblastic leukaemia in children' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Leukaemia in the marrow"] --> risk{"Risk<br/>group?"}
  risk -->|"age 1–9, white cells<br/>under 50,000"| std["Standard<br/>chemotherapy"]
  risk -->|"10 or older, or<br/>50,000 or more"| high["More medicines,<br/>higher doses"]
  risk -->|"under 1 year or<br/>some gene changes"| vhigh["Strongest plan; targeted tablet<br/>for Philadelphia chromosome"]
  std --> cns["Chemotherapy into<br/>the spinal fluid"]
  high --> cns
  vhigh --> cns
  cns --> resp{"Leukaemia left<br/>after 4 weeks?"}
  resp -->|yes| vhigh
  resp -->|no| main["Consolidation, then<br/>maintenance"]
  main -->|it returns| rel["Blinatumomab, CAR T cells,<br/>inotuzumab or transplant"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. White cell counts are per microlitre.
