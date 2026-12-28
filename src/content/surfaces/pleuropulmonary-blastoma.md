---
title: 'Pleuropulmonary blastoma'
license: nci-text
diagram:
  summary: 'A lung tumour of small children.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Pleuropulmonary blastoma' }]
  specialties: [Oncology, Paediatrics]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: [nci-ppb/a]
    img: [nci-ppb/c]
    cyst: [nci-ppb/c, nci-ppb/d]
    cy: [nci-ppb/d]
    sol: [nci-ppb/c, nci-ppb/e]
    chem: [nci-ppb/e]
    gene: [nci-ppb/b]
    fu: [nci-ppb/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pleuropulmonary blastoma' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Small child: cough or pneumonia that stays,<br/>or a cyst on the X-ray"] --> img["CT of<br/>the chest"]
  img --> cyst{"Only cysts, or<br/>solid parts?"}
  cyst -->|only cysts| cy["Remove the lobe;<br/>often enough"]
  cyst -->|solid parts| sol["MRI of the brain,<br/>look for spread"]
  sol --> chem["Chemotherapy and removal<br/>of the lobe"]
  cy --> gene["DICER1 test for the child,<br/>then for the family"]
  chem --> gene
  gene --> fu["Scans for years: it can<br/>return as a solid tumour"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
