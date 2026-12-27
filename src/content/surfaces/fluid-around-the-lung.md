---
title: 'Fluid around the lung'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'What the fluid says about the cause.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Pleural effusion' }]
  specialties: [Pulmonology, Internal medicine]
  systems: [Respiratory system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [ics-pleural-2024/risk]
    li: [ics-pleural-2024/light]
    tr: [ics-pleural-2024/tr]
    hf: [ics-pleural-2024/mis, ics-pleural-2024/bnp]
    ex: none
    tb: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fluid around the lung' }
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
  start["Fluid around the lung:<br/>needle with ultrasound"] --> li{"Light's criteria:<br/>exudate?"}
  li -->|no| tr["Heart failure or<br/>liver disease"]
  li -->|yes| hf{"On water tablets? Albumin difference<br/>above 1.2 g/dl?"}
  hf -->|yes| tr
  hf -->|no| ex["Exudate: cells, pH, sugar,<br/>germs, cancer cells"]
  ex --> tb["Infection, tuberculosis,<br/>cancer, clot"]
```

Point at a box to see the recommendation behind it.

Exudate if protein ratio is over 0.5, or LDH ratio over 0.6, or fluid LDH over two thirds of the upper normal limit. Those limits and the last two boxes are general knowledge. For pus see [pus in the chest](../pus-in-the-chest/).
