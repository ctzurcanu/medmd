---
title: 'Multiple myeloma'
license: nci-text
diagram:
  summary: 'From an M protein in the blood to treatment.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Multiple myeloma' }]
  specialties: [Oncology, Haematology]
  systems: [Blood, Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-myeloma/a]
    org: [nci-myeloma/b, nci-myeloma/c]
    low: [nci-myeloma/b, nci-myeloma/c]
    fit: [nci-myeloma/d, nci-myeloma/e]
    tr: [nci-myeloma/d]
    tp: [nci-myeloma/d]
    no: [nci-myeloma/e]
    mt: [nci-myeloma/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Multiple myeloma' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["M protein in blood or urine:<br/>marrow, imaging, calcium, kidneys"] --> org{"Bones, kidneys, calcium<br/>or blood affected?"}
  org -->|no| low["MGUS or smouldering:<br/>watch regularly"]
  low -->|changes| org
  org -->|yes| fit{"Fit for a<br/>transplant?"}
  fit -->|yes| tr["Three or four medicines<br/>together"]
  tr --> tp["High-dose chemotherapy,<br/>own stem cells"]
  fit -->|no| no["Two to four medicines,<br/>gentler doses"]
  tp --> mt["Maintenance"]
  no --> mt
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. The number of medicines is general knowledge; the source lists the names.
