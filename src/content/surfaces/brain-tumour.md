---
title: 'Brain tumour in adults'
license: nci-text
diagram:
  summary: 'From the first sign to treatment by kind.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Brain tumour' }, { name: 'Glioblastoma' }, { name: 'Meningioma' }]
  specialties: [Oncology, Neurology]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-brain/a]
    mri: [nci-brain/a]
    kind: [nci-brain/a]
    men: [nci-brain/e]
    low: [nci-brain/b]
    three: [nci-brain/c]
    gbm: [nci-brain/d]
    met: [nci-brain/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Brain tumour in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Morning headache, first seizure,<br/>change in speech or behaviour"] --> mri["MRI, then biopsy<br/>or removal"]
  mri --> kind{"What<br/>is it?"}
  kind -->|meningioma| men["Watch without symptoms;<br/>surgery or focused radiation"]
  kind -->|slow glioma| low["Surgery; radiation and<br/>chemotherapy when needed"]
  kind -->|grade III| three["Surgery and radiation, with<br/>or without chemotherapy"]
  kind -->|glioblastoma| gbm["Surgery, radiation with chemo-<br/>therapy, then chemotherapy"]
  kind -->|spread from elsewhere| met["Focused radiation or surgery;<br/>radiation of the brain"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
