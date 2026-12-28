---
title: 'Langerhans cell histiocytosis'
license: nci-text
diagram:
  summary: 'From one spot in a bone to many organs.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Langerhans cell histiocytosis' }]
  specialties: [Oncology, Paediatrics]
  systems: [Immune system, Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adults]
  boxes:
    start: [nci-lch/a]
    bio: [nci-lch/b]
    lung: [nci-lch/g]
    smo: [nci-lch/g]
    org: [nci-lch/c]
    high: [nci-lch/f]
    one: [nci-lch/d, nci-lch/e]
    skin: [nci-lch/d]
    bone: [nci-lch/e]
    many: [nci-lch/f]
    fu: [nci-lch/h]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Langerhans cell histiocytosis' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Sore lump on a bone, scaly rash that<br/>stays, or great thirst"] --> bio["Biopsy with BRAF test; look at<br/>bones, liver, blood, hormones"]
  bio --> lung{"Adult smoker, only<br/>the lungs?"}
  lung -->|yes| smo["Stop smoking: often<br/>gets better"]
  lung -->|no| org{"Liver, spleen or<br/>bone marrow?"}
  org -->|yes| high["Chemotherapy with steroid now;<br/>BRAF medicine if no answer"]
  org -->|no| one{"What<br/>is affected?"}
  one -->|only skin| skin["Watch, or<br/>treat the skin"]
  one -->|one bone| bone["Scrape out, with or without steroid;<br/>often heals"]
  one -->|"several, or near eye or ear"| many["Chemotherapy<br/>with steroid"]
  skin --> fu["Look for return, thirst, growth<br/>and hearing for years"]
  bone --> fu
  many --> fu
  high --> fu
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
