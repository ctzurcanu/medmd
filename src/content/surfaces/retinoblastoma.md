---
title: 'Retinoblastoma: a white pupil'
license: nci-text
diagram:
  summary: 'Eye cancer in small children.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Retinoblastoma' }]
  specialties: [Oncology, Paediatrics, Ophthalmology]
  systems: [Sense organs]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: [nci-retinoblastoma/a]
    exam: [nci-retinoblastoma/b]
    out: none
    sys: [nci-retinoblastoma/e]
    save: [nci-retinoblastoma/c, nci-retinoblastoma/d]
    keep: [nci-retinoblastoma/c]
    rem: [nci-retinoblastoma/d]
    gene: [nci-retinoblastoma/f]
    fol: [nci-retinoblastoma/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Retinoblastoma: a white pupil' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["White pupil in a photo<br/>or crossed eyes"] --> exam["Within days: eye doctor,<br/>wide pupils, MRI, gene test"]
  exam --> out{"Outside<br/>the eye?"}
  out -->|yes| sys["Strong chemotherapy,<br/>with radiation or stem cells"]
  out -->|no| save{"Can the eye<br/>be saved?"}
  save -->|yes| keep["Chemotherapy, then freezing,<br/>heat or plaque radiation"]
  save -->|no| rem["Remove the eye"]
  keep --> gene{"Inherited<br/>RB1 change?"}
  rem --> gene
  gene -->|yes| fol["Eye checks every 2–4 months;<br/>test the family"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. "Within days" is general knowledge.
