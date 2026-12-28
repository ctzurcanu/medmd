---
title: 'Rhabdoid tumour of the brain'
license: nci-text
diagram:
  summary: 'Fast growing, in children under 3.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Rhabdoid tumor' }]
  specialties: [Oncology, Neurosurgery, Paediatrics]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [nci-atrt/a]
    test: [nci-atrt/b]
    op: [nci-atrt/d]
    gene: [nci-atrt/c]
    fam: [nci-atrt/c]
    age: [nci-atrt/e]
    che: [nci-atrt/d, nci-atrt/e]
    rad: [nci-atrt/d]
    back: [nci-atrt/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Rhabdoid tumour of the brain' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
  - { from: 'box:test', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Small child: vomiting, sleepy, unsteady,<br/>within days or weeks"] --> test["MRI of brain and spine;<br/>ultrasound of the kidneys"]
  test --> op["Surgery"]
  op --> gene["Test the genes SMARCB1<br/>and SMARCA4 in the blood"]
  gene --> fam["Changed from birth: counselling,<br/>checks for other tumours"]
  op --> age{"3 years<br/>or younger?"}
  age -->|yes| che["Chemotherapy, high doses with stem cells;<br/>little or later radiation"]
  age -->|no| rad["Radiation and<br/>chemotherapy"]
  che --> back["Best in a study; if it returns,<br/>relief or a new study"]
  rad --> back
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
