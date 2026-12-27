---
title: 'Stopping glucocorticoid tablets safely'
license: cc-by-nc-4.0
diagram:
  summary: 'When they can stop at once, how to taper, and what morning cortisol means.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Adrenal insufficiency' }]
  specialties: [Endocrinology, General practice, Rheumatology]
  systems: [Endocrine system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: none
    long: [ese-adrenal-2024/2.1, ese-adrenal-2024/2.2]
    stop: [ese-adrenal-2024/2.1]
    need: [ese-adrenal-2024/2.2]
    keep: [ese-adrenal-2024/2.2]
    taper: [ese-adrenal-2024/2.2, ese-adrenal-2024/2.3]
    phys: [ese-adrenal-2024/2.6]
    cort: [ese-adrenal-2024/2.6, ese-adrenal-2024/2.7a]
    slow: [ese-adrenal-2024/2.6]
    safe: [ese-adrenal-2024/2.7a]
    rep: [ese-adrenal-2024/2.7b, ese-adrenal-2024/2.7c]
    year: [ese-adrenal-2024/2.11]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Stopping glucocorticoid tablets safely' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: adrenals, label: Adrenal glands, latin: 'glandulae suprarenales', select: ['ZA:Suprarenal gland.l', 'ZA:Suprarenal gland.r'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:cort', to: adrenals, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Person taking<br/>glucocorticoids"] --> long{"Longer than<br/>3 to 4 weeks?"}
  long -->|no| stop["Stop without<br/>tapering"]
  long -->|yes| need{"Disease controlled,<br/>no longer needed?"}
  need -->|no| keep["Do not taper"]
  need -->|yes| taper["Taper to 4 to 6 mg<br/>of prednisone a day"]
  taper --> phys{"Then"}
  phys -->|by symptoms| slow["Continue to<br/>taper slowly"]
  phys -->|by test| cort{"Morning cortisol<br/>(nmol/l)"}
  cort -->|above 300| safe["Stop safely"]
  cort -->|300 or below| rep["Stay on this dose, repeat<br/>in weeks to months"]
  rep --> year["No recovery in a year:<br/>refer to endocrinology"]
```

Point at a box to see the recommendation behind it.

Until recovery is shown, people need extra glucocorticoids during illness and surgery: see [glucocorticoids during illness](../glucocorticoid-stress-dose/).
