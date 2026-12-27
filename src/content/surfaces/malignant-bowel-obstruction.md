---
title: 'Bowel obstruction in advanced cancer'
license: cc-by-4.0
diagram:
  summary: 'Relief of symptoms, stent, or drainage.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Malignant bowel obstruction' }]
  specialties: [Oncology, Palliative care, Surgery]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [mascc-mbo-2022/npo]
    where: none
    stent: [mascc-mbo-2022/stent]
    part: [mascc-mbo-2022/met]
    sym1: [mascc-mbo-2022/met, mascc-mbo-2022/ster]
    sym2: [mascc-mbo-2022/oct, mascc-mbo-2022/hal, mascc-mbo-2022/ster]
    vom: none
    ng: [mascc-mbo-2022/ng]
    eat: [mascc-mbo-2022/npo]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bowel obstruction in advanced cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: large-intestine, label: Large intestine, latin: 'intestinum crassum', select: ['HA:large-intestine'], view: front }
      - { id: small-intestine, label: Small intestine, latin: 'intestinum tenue', select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:stent', to: large-intestine, type: shown-on-body }
  - { from: 'box:part', to: small-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Obstruction on imaging:<br/>nothing by mouth at first"] --> where{"One blockage in the<br/>large bowel?"}
  where -->|yes| stent["Stent preferred, if<br/>no perforation"]
  where -->|no| part{"Complete?"}
  part -->|partial| sym1["Metoclopramide,<br/>short steroid course"]
  part -->|complete| sym2["Octreotide, haloperidol,<br/>short steroid course;<br/>no metoclopramide"]
  sym1 --> vom{"Still<br/>vomiting?"}
  sym2 --> vom
  vom -->|yes| ng["Stomach tube; gastrostomy<br/>if it lasts"]
  vom -->|no| eat["Slowly start<br/>eating again"]
```

Point at a box to see the recommendation behind it.

Surgery for several blockages helps only a carefully chosen few. Pain relief goes on throughout.
