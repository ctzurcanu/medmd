---
title: 'Medulloblastoma: brain tumour in children'
license: nci-text
diagram:
  summary: 'Signs, surgery, and care with radiation in the youngest.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Medulloblastoma' }]
  specialties: [Oncology, Paediatrics, Neurology]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: [nci-medullo/a]
    mri: [nci-medullo/b]
    op: [nci-medullo/c, nci-medullo/d]
    age: [nci-medullo/c]
    young: [nci-medullo/c]
    risk: [nci-medullo/d]
    avg: [nci-medullo/d]
    high: [nci-medullo/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Medulloblastoma: brain tumour in children' }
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
  start["Unsteady walking, morning headache<br/>that eases after vomiting"] --> mri["MRI of the brain<br/>and spine"]
  mri --> op["Remove as much<br/>as is safe"]
  op --> age{"Age 3 or<br/>younger?"}
  age -->|yes| young["Chemotherapy; brain and spine<br/>radiation is avoided"]
  age -->|no| risk{"Tumour left<br/>or spread?"}
  risk -->|no| avg["Radiation of brain and spine,<br/>with chemotherapy"]
  risk -->|yes| high["Larger dose of radiation,<br/>with chemotherapy"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
