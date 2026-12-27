---
title: 'Failing adrenal glands'
license: za-ndoh
diagram:
  summary: 'Treat a crisis before the tests.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Adrenal insufficiency' }]
  specialties: [Endocrinology, Emergency medicine]
  systems: [Endocrine system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    cr: [za-endo/a1]
    now: [za-endo/a1]
    cor: [za-endo/a2]
    no: [za-endo/a2]
    test: [za-endo/a2]
    rx: [za-endo/a3]
    sick: [za-endo/a3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Failing adrenal glands' }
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
  start["Weakness, weight loss,<br/>low blood pressure"] --> cr{"Shock or vomiting?"}
  cr -->|yes| now["Hydrocortisone 100 mg by vein<br/>and saline at once"]
  cr -->|no| cor{"Morning<br/>cortisol?"}
  cor -->|above 500 nmol/l| no["Unlikely"]
  cor -->|100–450| test["ACTH test"]
  cor -->|very low| rx["Hydrocortisone tablets,<br/>fludrocortisone if needed"]
  now --> rx
  test -->|abnormal| rx
  rx --> sick["Double the dose<br/>when ill"]
```

Point at a box to see the recommendation behind it.

Between 450 and 500 nmol/l the laboratory method decides. See [stress doses](../glucocorticoid-stress-dose/).
