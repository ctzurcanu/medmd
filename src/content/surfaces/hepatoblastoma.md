---
title: 'Liver cancer in small children'
license: nci-text
diagram:
  summary: 'Hepatoblastoma: a firm lump in the belly.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Hepatoblastoma' }]
  specialties: [Oncology, Paediatrics]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: [nci-hepatoblastoma/f]
    afp: [nci-hepatoblastoma/a]
    rem: [nci-hepatoblastoma/b]
    sur: [nci-hepatoblastoma/c]
    che: [nci-hepatoblastoma/d, nci-hepatoblastoma/e]
    now2: [nci-hepatoblastoma/d, nci-hepatoblastoma/e]
    op2: [nci-hepatoblastoma/d]
    tx2: [nci-hepatoblastoma/d]
    fu: [nci-hepatoblastoma/a]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Liver cancer in small children' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Small child with a lump<br/>in the belly"] --> afp["AFP in the blood, ultrasound,<br/>MRI, CT of the chest"]
  afp --> rem{"Can it be removed<br/>completely now?"}
  rem -->|yes| sur["Surgery, then<br/>chemotherapy"]
  rem -->|"no, or it has spread"| che["Chemotherapy<br/>first"]
  che --> now2{"Can it be<br/>removed now?"}
  now2 -->|yes| op2["Surgery, then more<br/>chemotherapy"]
  now2 -->|no| tx2["Think of a<br/>liver transplant"]
  sur --> fu["AFP, scans and<br/>hearing tests"]
  op2 --> fu
  tx2 --> fu
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Early birth and some inherited diseases raise the risk (general knowledge).
