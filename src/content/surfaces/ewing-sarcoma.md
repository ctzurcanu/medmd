---
title: 'Ewing sarcoma'
license: nci-text
diagram:
  summary: 'Bone or soft tissue cancer in young people.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Ewing sarcoma' }]
  specialties: [Oncology, Paediatrics]
  systems: [Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: [nci-ewing/a]
    cord: [nci-ewing/a]
    em: none
    bio: [nci-ewing/b]
    chemo: [nci-ewing/c, nci-ewing/d]
    loc: [nci-ewing/c]
    rem: [nci-ewing/c]
    rad: [nci-ewing/c]
    rel: [nci-ewing/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Ewing sarcoma' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Warm lump, bone pain,<br/>fever without cause"] --> cord{"Weak legs or<br/>loss of feeling?"}
  cord -->|yes| em["Same day: pressure on<br/>the spinal cord"]
  cord -->|no| bio["MRI, scans, marrow,<br/>biopsy with gene tests"]
  em --> bio
  bio --> chemo["Chemotherapy<br/>first"]
  chemo --> loc{"Can it be removed<br/>completely?"}
  loc -->|yes| rem["Surgery, sometimes<br/>with radiation"]
  loc -->|no| rad["Radiation"]
  rem -->|it returns| rel["Chemotherapy, surgery,<br/>radiation, own stem cells"]
  rad -->|it returns| rel
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. "Same day" is general knowledge; see [pressure on the spinal cord](../spinal-cord-compression/).
