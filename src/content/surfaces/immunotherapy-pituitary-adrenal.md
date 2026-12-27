---
title: 'Pituitary and adrenal problems during cancer immunotherapy'
license: cc-by-4.0
diagram:
  summary: 'Recognising an adrenal crisis and replacing the missing hormones.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hypophysitis' }, { name: 'Adrenal insufficiency' }]
  specialties: [Endocrinology, Oncology, Emergency medicine]
  systems: [Endocrine system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [ese-ici-2022/cont]
    ill: [ese-ici-2022/crisis]
    cris: [ese-ici-2022/crisis]
    where: none
    comp: [ese-ici-2022/nohigh, ese-ici-2022/talk]
    high: [ese-ici-2022/nohigh, ese-ici-2022/talk]
    repl: [ese-ici-2022/acth, ese-ici-2022/first, ese-ici-2022/t4, ese-ici-2022/di]
    prim: [ese-ici-2022/prim]
    teach: [ese-ici-2022/sick, ese-ici-2022/nostop]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pituitary and adrenal problems during cancer immunotherapy' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: adrenals, label: Adrenal glands, latin: 'glandulae suprarenales', select: ['ZA:Suprarenal gland.l', 'ZA:Suprarenal gland.r'], view: front, around: [skeletal, urinary] }
links:
  - { from: 'box:prim', to: adrenals, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected pituitary or adrenal<br/>failure on immunotherapy"] --> ill{"Acutely unwell?"}
  ill -->|yes| cris["Hydrocortisone 100 mg at once,<br/>50 mg every 6 hours, fluids"]
  ill -->|no| where{"Where is the<br/>problem?"}
  cris --> where
  where -->|adrenal| prim["Glucocorticoid and<br/>mineralocorticoid"]
  where -->|pituitary| comp{"Pressure on the<br/>optic nerves?"}
  comp -->|yes| high["High-dose steroids;<br/>discuss a pause"]
  comp -->|no| repl["Hydrocortisone 15 to 25 mg a day<br/>first, then levothyroxine;<br/>desmopressin if needed"]
  high --> repl
  repl --> teach["Teach sick day rules; do not<br/>stop without testing"]
  prim --> teach
```

Point at a box to see the recommendation behind it.

See also [thyroid problems](../immunotherapy-thyroid/) and [glucocorticoids during illness](../glucocorticoid-stress-dose/).
