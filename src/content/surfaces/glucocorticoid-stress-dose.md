---
title: 'Glucocorticoids during illness and surgery'
license: cc-by-nc-4.0
diagram:
  summary: 'Extra doses for people who take or recently took glucocorticoids, and the emergency of adrenal crisis.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Adrenal insufficiency' }]
  specialties: [Endocrinology, Emergency medicine, Anaesthesia]
  systems: [Endocrine system]
  stages: [Prevention, Treatment]
  patients: [Adults]
  boxes:
    start: [ese-adrenal-2024/3.1]
    crisis: [ese-adrenal-2024/3.2]
    inj: [ese-adrenal-2024/3.2, ese-adrenal-2024/dose]
    stress: [ese-adrenal-2024/3.1A, ese-adrenal-2024/3.1B]
    oral: [ese-adrenal-2024/3.1A]
    par: [ese-adrenal-2024/3.1B]
    worse: [ese-adrenal-2024/3.1B, ese-adrenal-2024/3.2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Glucocorticoids during illness and surgery' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: adrenals, label: Adrenal glands, latin: 'glandulae suprarenales', select: ['ZA:Suprarenal gland.l', 'ZA:Suprarenal gland.r'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:start', to: adrenals, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Current or recent glucocorticoids,<br/>adrenal recovery not shown"] --> crisis{"Unstable, vomiting<br/>or diarrhoea?"}
  crisis -->|yes, suspect adrenal crisis| inj["Hydrocortisone 100 mg at once<br/>and fluids, then 200 mg over 24 hours"]
  crisis -->|no| stress{"Kind of<br/>stress?"}
  stress -->|minor| oral["Extra dose<br/>by mouth"]
  stress -->|major illness, anaesthesia,<br/>nothing by mouth| par["Dose by<br/>injection"]
  oral --> worse{"Prolonged vomiting or<br/>becomes unstable?"}
  worse -->|yes| inj
```

Point at a box to see the recommendation behind it.

Adrenal crisis is considered whatever the type, dose or route of the glucocorticoid, including inhaled, topical and injected ones.
