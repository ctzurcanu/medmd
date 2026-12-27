---
title: 'Liver cancer: finding and staging'
license: cc-by-nc-4.0
diagram:
  summary: 'Six-monthly ultrasound, typical imaging, and first choices.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hepatocellular carcinoma' }]
  specialties: [Hepatology, Gastroenterology, Oncology]
  systems: [Digestive system]
  stages: [Screening, Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [bsg-hcc-2024/surv, bsg-hcc-2024/unfit]
    les: [bsg-hcc-2024/img]
    cont: [bsg-hcc-2024/surv]
    typ: [bsg-hcc-2024/img, bsg-hcc-2024/bx]
    bx: [bsg-hcc-2024/bx]
    st: [bsg-hcc-2024/stage]
    res: [bsg-hcc-2024/res]
    lt: [bsg-hcc-2024/lt]
    oth: [bsg-hcc-2024/stage, bsg-hcc-2024/bx]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Liver cancer: finding and staging' }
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
  start["Cirrhosis, fit for treatment: ultrasound<br/>+ AFP every 6 months"] --> les{"Lump of 1 cm<br/>or more?"}
  les -->|no| cont["Continue"]
  les -->|yes| typ{"Typical on multiphase<br/>CT or MRI?"}
  typ -->|no| bx["Biopsy"]
  typ -->|yes| st{"Stage: tumour, liver<br/>and fitness"}
  bx -->|cancer| st
  st -->|single, liver working well| res["Surgery"]
  st -->|failing liver, within criteria| lt["Transplantation"]
  st -->|other| oth["Ablation, embolisation or systemic<br/>treatment by the<br/>specialist team"]
```

Point at a box to see the recommendation behind it.

Without cirrhosis the diagnosis always needs a biopsy, and surgery is preferred.
