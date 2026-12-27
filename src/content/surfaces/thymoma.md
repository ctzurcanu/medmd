---
title: 'Thymoma'
license: nci-text
diagram:
  summary: 'A tumour behind the breastbone.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Thymoma' }]
  specialties: [Oncology]
  systems: [Immune system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    mg: none
    cut: none
    early: [nci-thymoma/a]
    later: [nci-thymoma/b, nci-thymoma/d]
    no: [nci-thymoma/c]
    again: [nci-thymoma/c]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Thymoma' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Lump behind the breastbone<br/>on a scan"] --> mg["Before surgery: check for<br/>myasthenia gravis"]
  mg --> cut{"Can it be<br/>removed?"}
  cut -->|"yes, stage I–II"| early["Surgery, sometimes<br/>radiation"]
  cut -->|"yes, stage III–IV<br/>or carcinoma"| later["Surgery and radiation;<br/>chemotherapy for some"]
  cut -->|no| no["Chemotherapy, with or<br/>without radiation"]
  no --> again["Surgery if it has<br/>become possible"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. The check for [myasthenia gravis](../myasthenia-gravis/) is general knowledge.
